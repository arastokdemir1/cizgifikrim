// Blog örnek videoları: oynat/durdur düğmesi. Otomatik oynatma YALNIZ prefers-reduced-motion yoksa.
// JS yoksa videolar kendi denetimleriyle (controls) çalışır; düğme gizli kalır.
(function () {
  var azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-blog-video]').forEach(function (kutu) {
    var v = kutu.querySelector('video'), d = kutu.querySelector('.video-dugme');
    if (!v || !d) return;
    v.controls = false; d.hidden = false;
    var yaz = function () {
      var oynuyor = !v.paused;
      d.setAttribute('aria-pressed', oynuyor ? 'true' : 'false');
      d.textContent = oynuyor ? 'Duraklat' : 'Oynat';
    };
    d.addEventListener('click', function () { if (v.paused) v.play().catch(function () {}); else v.pause(); });
    v.addEventListener('play', yaz); v.addEventListener('pause', yaz);
    yaz();
    if (!azHareket) v.play().catch(function () {});
  });
})();
