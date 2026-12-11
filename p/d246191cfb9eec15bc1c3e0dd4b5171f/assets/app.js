// Mobil menüyü kapatır ve saat tablosunda bugünün satırını işaretler. Site veri göndermez.
document.querySelectorAll('.mnav').forEach(function (m) {
  m.addEventListener('click', function (e) { if (e.target.closest('a')) m.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') m.open = false; });
});
(function () {
  var gun;
  try {
    var ad = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Europe/Istanbul' }).format(new Date());
    gun = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(ad);
  } catch (e) { return; }
  document.querySelectorAll('.saat-tablo tr[data-gun]').forEach(function (tr) {
    if (tr.getAttribute('data-gun').split(' ').indexOf(String(gun)) < 0) return;
    tr.classList.add('bugun');
    tr.querySelector('th').insertAdjacentHTML('beforeend', ' <small>bugün</small>');
  });
})();
