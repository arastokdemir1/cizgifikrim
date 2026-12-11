// Telefonda soru kutuları kapalı başlar (sayfa kısalsın).
if (window.matchMedia('(max-width:760px)').matches) {
  document.querySelectorAll('details[open]:not(.mnav)').forEach(function (d) { d.open = false; });
}
// Menü bağlantısına tıklanınca ya da Esc ile mobil menüyü kapatır. Site veri göndermez.
document.querySelectorAll('.mnav').forEach(function (m) {
  m.addEventListener('click', function (e) { if (e.target.closest('a')) m.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') m.open = false; });
});
