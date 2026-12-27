// CizgiFikrim — birinci taraf ziyaretçi analitiği (v1 vitrin sürümü).
// Fark (eski assets/js/analytics.js'e göre): sessiz catch YOK, ağ hatası ve HTTP 2xx dışı yanıt console.warn ile görünür;
// sayfa yolu yalnız pathname (sorgu dizesi gönderilmez; tek istisna: doğrulanmış `kaynak` etiketi ayrı alanda; Backend-2 page regex'i ?/= karakterlerini kabul etmez, gizlilik için de daha iyi).
// Üçüncü taraf reklam/analitik servisi YOK; veri yalnızca kendi Supabase
// projemize gider, kimseyle paylaşılmaz. Çerez kullanmaz; kalıcı yerel depolama (localStorage) kullanmaz.
// Tarayıcıda yalnız sekme kapanınca silinen oturum kimliği (sessionStorage cf_sid) tutulur; rastgele bir dizedir,
// ada/e-postaya hiç bağlanmaz. "Do Not Track" / "Global Privacy Control" açıksa hiçbir şey kaydedilmez.
// Yerel geliştirme adreslerinde (localhost vb.) hiçbir istek gitmez. Ayrıntı: /gizlilik/
(() => {
  'use strict';
  // Eski sürümün bıraktığı kalıcı ziyaretçi kimliği varsa tarayıcıdan sil (yerel depolamada ölçüm anahtarı kalmaz).
  try { localStorage.removeItem('cf_vid'); } catch (_) { /* depolama kapalı */ }
  try {
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  } catch (_) { /* eski tarayıcı — devam et */ }

  // Geliştirme/test ortamı üretim tablosuna ziyaret yazmaz (localhost, 127.0.0.1, ::1, *.localhost, file://).
  const host = location.hostname;
  if (!['cizgifikrim.net', 'www.cizgifikrim.net'].includes(host)) return;

  const REST = `${(typeof SUPABASE_URL !== 'undefined' && SUPABASE_URL) || 'https://iekdktdhhryqewvcrnmr.supabase.co'}/rest/v1`;
  const KEY = (typeof SUPABASE_ANON_KEY !== 'undefined' && SUPABASE_ANON_KEY)
    || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlla2RrdGRoaHJ5cWV3dmNybm1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQzMTA4NjIsImV4cCI6MjA5OTg4Njg2Mn0.1R70BzCmDdXbTpVGGk19y9ThY9n7dDJ7SMcJWc5Uhl4';

  const rid = () => {
    try { return crypto.randomUUID().replace(/-/g, ''); } catch (_) { return `${Date.now()}${Math.random()}`.replace(/\D/g, '').slice(0, 24); }
  };
  const store = (get, set) => { try { return get(); } catch (_) { try { return set(); } catch (__) { return null; } } };
  // Kalıcı ziyaretçi kimliği (localStorage cf_vid) YOK. Yalnız oturum kimliği (sessionStorage cf_sid) vardır; sekme kapanınca silinir.
  // site_visits/site_clicks şemasında visitor_id zorunlu (NOT NULL, ^[A-Za-z0-9_-]{8,40}$): şemaya dokunmadan oturum kimliği aynı alana yazılır.
  const sessionId = store(
    () => sessionStorage.getItem('cf_sid') || (() => { const v = rid(); sessionStorage.setItem('cf_sid', v); return v; })(),
    () => rid(),
  );
  const visitorId = sessionId;
  if (!visitorId || !sessionId) return;

  const page = () => location.pathname.replace(/^\/+/, '/').slice(0, 200);
  const referrer = () => {
    if (!document.referrer) return null;
    try {
      const r = new URL(document.referrer);
      // Kendi sitemizden gelen geçişlerde referrer'ı boş bırakıyoruz;
      // yalnızca dış kaynak (arama, sosyal, başka site) ilginç.
      return r.origin === location.origin ? null : document.referrer.slice(0, 300);
    } catch (_) { return document.referrer.slice(0, 300); }
  };
  // Bağlantı kaynağı etiketi (?kaynak=eposta-…, blog-haftalik, seo-…): YALNIZ ^[a-z0-9-]{3,40}$ ise alınır; başka her parametre
  // (utm, e-posta, kimlik vb.) yok sayılır ve hiçbir yere yazılmaz. Geçersiz/yoksa alan hiç gönderilmez.
  const kaynak = () => {
    try {
      const v = new URLSearchParams(location.search).get('kaynak');
      return v && /^[a-z0-9-]{3,40}$/.test(v) ? v : null;
    } catch (_) { return null; }
  };
  const viewport = () => (matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop');

  // Sessiz bozulma yok: ağ hatası ve 2xx dışı yanıt görünür uyarı üretir.
  const uyar = (hata) => console.warn('[analytics]', hata && hata.message ? hata.message : hata);
  const send = (method, path, body) => fetch(`${REST}/${path}`, {
    method,
    keepalive: true,
    headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: `Bearer ${KEY}`, Prefer: 'return=minimal' },
    body: JSON.stringify(body),
  }).then((yanit) => { if (!yanit.ok) uyar(new Error(`${method} ${path} -> HTTP ${yanit.status}`)); return yanit; });

  // ── Sayfa görüntüleme + süre ────────────────────────────────────────────
  // Görüntüleme satırı sayfa yüklenir yüklenmez eklenir (page kesin canlı,
  // bu yüzden garanti ulaşır). Süre ise ancak sayfadan AYRILIRKEN belli olur;
  // o an başlatılan istekler tarayıcı tarafından güvenilir şekilde
  // tamamlanmayabilir (ölçüldü), bu yüzden süreyi ayrı bir UPDATE olarak,
  // en iyi çaba ile deniyoruz — başarısız olursa yalnızca o satırın süresi
  // boş kalır, görüntüleme kaydı hiçbir zaman kaybolmaz veya çiftlenmez.
  // id'yi kendimiz üretiyoruz (id: rid() ile insert ediyoruz) ki PATCH için
  // sunucudan geri okumaya (return=representation → SELECT izni gerektirir,
  // anon'a bunu vermek istemiyoruz — sadece admin okuyabilsin) ihtiyaç olmasın.
  const currentPage = page();
  const currentReferrer = referrer();
  const currentViewport = viewport();
  const visitId = rid();
  const currentKaynak = kaynak();
  const visitRow = {
    id: visitId, visitor_id: visitorId, session_id: sessionId, page: currentPage,
    referrer: currentReferrer, viewport: currentViewport,
  };
  if (currentKaynak) {
    // Sütun henüz canlıda yoksa sunucu 400 döner: görüntüleme kaybolmasın diye kaynaksız bir kez daha dene (migrasyon önce yayınlanmalı).
    send('POST', 'site_visits', { ...visitRow, kaynak: currentKaynak }).then((yanit) => {
      if (yanit && yanit.status === 400) return send('POST', 'site_visits', visitRow);
    }).catch(uyar);
  } else {
    send('POST', 'site_visits', visitRow).catch(uyar);
  }

  // Etiketle gelen ziyaretçi Mağaza Radarı kaydına geçerse aynı etiket kayıt bağlantısına taşınır (yoksa her kayıt 'site-landing' görünür).
  if (currentKaynak) {
    const tasi = () => document.querySelectorAll('a[href^="https://uye.cizgifikrim.net/#/kayit"]').forEach((a) => {
      a.setAttribute('href', a.getAttribute('href').replace(/([?&]kaynak=)[a-z0-9-]*/, `$1${currentKaynak}`));
    });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tasi); else tasi();
  }

  const start = Date.now();
  let durationSent = false;
  const sendDuration = () => {
    if (durationSent) return;
    durationSent = true;
    const duration = Math.min(14400, Math.max(0, Math.round((Date.now() - start) / 1000)));
    // Dar RPC (20261004100100): yalnız bu ziyaretin boş süresini bir kez yazar.
    send('POST', 'rpc/set_visit_duration', { p_visit_id: visitId, p_seconds: duration }).catch(uyar);
  };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sendDuration(); });
  addEventListener('pagehide', sendDuration);

  // ── Tıklamalar ──────────────────────────────────────────────────────────
  // Yalnızca bağlantı ve düğmeler; form alanlarına ya da serbest metne hiç
  // dokunulmaz (mesaj içeriği bu şekilde asla yakalanmaz).
  const labelOf = (el) => {
    const explicit = el.getAttribute('data-track');
    if (explicit) return explicit.slice(0, 120);
    const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (text) return text.slice(0, 80);
    const href = el.getAttribute('href');
    if (href) return `link:${href.slice(0, 100)}`;
    return el.tagName.toLowerCase();
  };
  document.addEventListener('click', (event) => {
    const el = event.target.closest('a, button');
    if (!el || el.closest('[data-no-track]')) return;
    send('POST', 'site_clicks', { visitor_id: visitorId, session_id: sessionId, page: currentPage, label: labelOf(el) }).catch(uyar);
  }, { capture: true });
})();
