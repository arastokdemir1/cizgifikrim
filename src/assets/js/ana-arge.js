// Ana sayfa girişi: ArGe kartındaki sessiz döngü video. Otomatik oynatma YALNIZ prefers-reduced-motion yoksa; aksi halde poster görünür.
(function () {
  var v = document.querySelector('[data-arge-video]');
  if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  v.play().catch(function () {});
})();
