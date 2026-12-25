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
