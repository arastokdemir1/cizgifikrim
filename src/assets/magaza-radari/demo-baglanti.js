/* Tanıtım sayfası: adım bağlantıları canlı önizleme çerçevesini (iframe, /magaza-radari/demo/) ilgili ekrana götürür.
   Mobilde (≤860px) ilgili ekranı demo sayfasında yeni sekmede açar; JS yokken bağlantı demo sayfasının açılışını yeni sekmede açar. Hash rotaları uygulamanın gerçek rotalarıdır. */
(function () {
  var f = document.getElementById('demo-cerceve'); if (!f) return;
  var dar = window.matchMedia('(max-width:860px)'), az = window.matchMedia('(prefers-reduced-motion:reduce)');
  [].forEach.call(document.querySelectorAll('[data-demo-rota]'), function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var url = new URL(f.getAttribute('data-demo') + '#/' + a.getAttribute('data-demo-rota'), location.href).href;
      if (dar.matches) { window.open(url, '_blank', 'noopener'); return; }
      f.src = url;
      var k = f.parentNode; if (k && k.scrollIntoView) k.scrollIntoView({ behavior: az.matches ? 'auto' : 'smooth', block: 'center' });
    });
  });
})();
