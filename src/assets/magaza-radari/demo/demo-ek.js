/* Demo ek betiği (uygulama dosyasına dokunulmaz; uygulamadan ÖNCE çalışır).
   1) Tanıtım sayfasında iframe içindeyse dön bağlantısı gizlenir.
   2) Başlangıç teması Açık: uygulamanın kayıt anahtarı "mr.durum.v1" (alan: tema = oto|acik|koyu). Kayıt yoksa tema "acik" yazılır;
      eskiden kayıtlı "oto" (ziyaretçi seçmemiş, uygulama varsayılanı) bir kez "acik"a çekilir. Sonraki seçimler (koyu/oto) aynen korunur. */
try { if (window.self !== window.top) document.documentElement.classList.add('gomulu'); } catch (e) { document.documentElement.classList.add('gomulu'); }
try {
  var depo = window.localStorage, ANAHTAR = 'mr.durum.v1', ISARET = 'mr.demo.tema-acik-v1';
  if (!depo.getItem(ISARET)) {
    var s = null; try { s = JSON.parse(depo.getItem(ANAHTAR)); } catch (e) { s = null; }
    if (!s || typeof s !== 'object') s = {};
    if (s.tema !== 'koyu' && s.tema !== 'acik') { s.tema = 'acik'; depo.setItem(ANAHTAR, JSON.stringify(s)); }
    depo.setItem(ISARET, '1');
  }
} catch (e) { /* depo yoksa: uygulama bellek yedeğiyle Otomatik açılır */ }
