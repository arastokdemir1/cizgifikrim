// Numara ve ense seçimi tarif kartındaki alanlara yazılır.
(function () {
  function yaz(ad, deger) {
    var alan = document.querySelector('[data-alan="' + ad + '"]');
    if (!alan) return;
    alan.value = deger;
    alan.dispatchEvent(new Event('input', { bubbles: true }));
  }
  document.querySelectorAll('input[name="no"]').forEach(function (r) {
    r.addEventListener('change', function () { yaz('Yanlar', r.value); });
  });
  document.querySelectorAll('.fise').forEach(function (a) {
    a.addEventListener('click', function () {
      var r = document.querySelector('input[name="no"]:checked');
      if (r) yaz('Yanlar', r.value);
    });
  });
  var enseler = document.querySelectorAll('[data-ense]');
  enseler.forEach(function (d) {
    d.setAttribute('aria-pressed', 'false');
    d.addEventListener('click', function () {
      enseler.forEach(function (x) { x.setAttribute('aria-pressed', String(x === d)); });
      yaz('Ense', d.dataset.ense);
    });
  });
})();

// Talep formu (örnek): veri okunmaz, gönderilmez, saklanmaz; yalnız bilgi yazısı çıkar.
document.querySelectorAll('[data-talep]').forEach(function (d) {
  d.addEventListener('click', function () {
    var s = d.parentNode.querySelector('.talep-sonuc');
    s.textContent = 'Örnek site, talebiniz gönderilmedi. Gerçek sitede talep işletmenin e-postasına gider, bildirimi telefonundaki e-posta uygulamasına düşer.';
    var c = document.querySelector('.sabit-cubuk');
    s.style.scrollMarginBottom = ((c ? c.offsetHeight : 0) + 16) + 'px'; // alttaki sabit çubuğun üstünde kalsın
    s.scrollIntoView({ block: 'nearest' });
  });
});
