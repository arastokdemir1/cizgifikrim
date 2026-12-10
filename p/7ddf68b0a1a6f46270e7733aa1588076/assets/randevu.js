/* CizgiFikrim site-randevu bağlantısı. Form: <form id="randevu" data-site="SITE-ANAHTARI">, mesaj: #formmsg.
   Talep doğrudan işletmenin e-postasına gider; hiçbir yerde saklanmaz.
   KONSEPT MODU: form'da data-konsept="0312 ..." varsa hiçbir şey gönderilmez; mesaj gösterilir.
   Klinik onay verince data-konsept kaldırılır ve site-randevu haritasına adres eklenir. */
(function () {
  var f = document.getElementById('randevu');
  if (!f) return;
  var URL = 'https://iekdktdhhryqewvcrnmr.supabase.co/functions/v1/site-randevu';
  var msg = document.getElementById('formmsg');
  if (!f.querySelector('[name=web]')) {
    var hp = document.createElement('input');
    hp.type = 'text'; hp.name = 'web'; hp.tabIndex = -1; hp.autocomplete = 'off';
    hp.setAttribute('aria-hidden', 'true');
    hp.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
    f.appendChild(hp);
  }
  function yaz(t, ok) {
    if (!msg) return;
    msg.textContent = t;
    msg.classList.add('show');
    msg.style.color = ok ? '' : '#b3261e';
  }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    var k = f.getAttribute('data-konsept');
    if (k) { yaz('Bu bir konsept sayfadır; ' + (f.getAttribute('data-amac') || 'randevu') + ' için lütfen ' + k + ' numarasını arayın.', true); return; }
    var b = f.querySelector('[type=submit]');
    var v = { site: f.getAttribute('data-site') };
    new FormData(f).forEach(function (val, k) { v[k] = String(val); });
    if (!v.ad || v.ad.trim().length < 2 || (v.tel || '').replace(/\D/g, '').length < 10) {
      yaz('Lütfen adınızı ve telefon numaranızı yazın.', false); return;
    }
    if (b) { b.disabled = true; b.style.opacity = '.6'; }
    fetch(URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(v) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (j) {
        if (j.ok) { f.reset(); yaz('Talebiniz iletildi. En kısa sürede sizi arayacağız.', true); }
        else yaz(j.hata || 'Gönderilemedi. Lütfen telefonla ulaşın.', false);
      })
      .catch(function () { yaz('Bağlantı kurulamadı. Lütfen telefonla ulaşın.', false); })
      .then(function () { if (b) { b.disabled = false; b.style.opacity = ''; } });
  }, true);
})();
