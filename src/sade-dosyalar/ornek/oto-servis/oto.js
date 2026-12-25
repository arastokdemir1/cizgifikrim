// Gösterge panelinden seçilen lambayı servis fişine yazar.
document.querySelectorAll('[data-lamba]').forEach(function (d) {
  d.addEventListener('click', function () {
    var alan = document.querySelector('[data-alan="Yanan lamba"]');
    if (!alan) return;
    alan.value = d.dataset.lamba;
    alan.dispatchEvent(new Event('input', { bubbles: true }));
    var kutu = document.querySelector('.secenekler input[value="Arıza lambası"]');
    if (kutu && !kutu.checked) kutu.click();
  });
});

// Talep formu (örnek): veri okunmaz, gönderilmez, saklanmaz; yalnız bilgi yazısı çıkar.
document.querySelectorAll('[data-talep]').forEach(function (d) {
  d.addEventListener('click', function () {
    d.parentNode.querySelector('.talep-sonuc').textContent =
      'Örnek site, talebiniz gönderilmedi. Gerçek sitede talep işletmenin e-postasına gider, bildirimi telefonundaki e-posta uygulamasına düşer.';
  });
});
