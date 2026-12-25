// Ortak davranış: seçimden WhatsApp mesajı hazırlama ve kaydırınca belirme.
(function () {
  document.querySelectorAll('[data-mesaj]').forEach(function (kutu) {
    var onizleme = kutu.querySelector('[data-onizleme]');
    var gonder = kutu.querySelector('[data-gonder]');
    function kur() {
      var satirlar = [kutu.dataset.giris];
      var secilen = Array.prototype.map.call(
        kutu.querySelectorAll('.secenekler input:checked'),
        function (i) { return i.value; });
      if (secilen.length) satirlar.push(kutu.dataset.grup + ': ' + secilen.join(', '));
      kutu.querySelectorAll('[data-alan]').forEach(function (i) {
        var v = i.value.trim();
        if (v) satirlar.push(i.dataset.alan + ': ' + v);
      });
      var metin = satirlar.join('\n');
      onizleme.textContent = metin;
    }
    kutu.addEventListener('change', kur);
    kutu.addEventListener('input', kur);
    kur();
  });

  // ilk ekrandaki düğmeler görünürken alt çubuk aynı düğmeleri tekrarlamasın
  var ilk = document.querySelector('[data-cubuk-gizle]'), cubuk = document.querySelector('.sabit-cubuk');
  if (ilk && cubuk && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (g) { cubuk.classList.toggle('sakli', g[g.length - 1].isIntersecting); }).observe(ilk);
  }

  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var gozcu = new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (g) {
      if (g.isIntersecting) { g.target.classList.add('goruldu'); gozcu.unobserve(g.target); }
    });
  }, { rootMargin: '100000px 0px 320px 0px' }); // ekrana girmeden belirsin; hızlı kaydırmada atlanan da açılsın
  document.querySelectorAll('[data-belir]').forEach(function (el) {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('belirecek'); gozcu.observe(el); }
  });
})();

// Renk kartelası: seçilen ton mesaj kutusundaki "Renk tonu" alanına yazılır.
document.addEventListener('change', function (o) {
  if (!o.target.hasAttribute || !o.target.hasAttribute('data-ton')) return;
  var ad = o.target.value;
  document.querySelector('.secilen').textContent = ad;
  var bant = o.target.closest('.kartela-bolum');
  if (bant) bant.style.setProperty('--secili', o.target.closest('label').style.getPropertyValue('--r'));
  document.querySelectorAll('[data-alan="Renk tonu"]').forEach(function (i) {
    i.value = ad;
    i.dispatchEvent(new Event('input', { bubbles: true }));
  });
});

// Örnek site: Ara ve WhatsApp gerçek numara açmaz.
(function () {
  var kutu, zaman;
  document.addEventListener('click', function (o) {
    var d = o.target.closest && o.target.closest('[data-ornek]');
    if (!d) return;
    o.preventDefault();
    if (!kutu) {
      kutu = document.createElement('p');
      kutu.className = 'ornek-uyari';
      kutu.setAttribute('role', 'status');
      document.body.appendChild(kutu);
    }
    kutu.textContent = '';
    setTimeout(function () { kutu.textContent = 'Bu bir örnek. Gerçek sitede bu düğme işletmeyi arar ya da WhatsApp mesajı açar.'; }, 30);
    clearTimeout(zaman);
    zaman = setTimeout(function () { kutu.textContent = ''; }, 4000);
  });
})();

// Örnek talep formu: hiçbir yere veri gitmez, kaydedilmez.
document.addEventListener('click', function (o) {
  var d = o.target.closest && o.target.closest('[data-talep]');
  if (!d) return;
  var s = d.parentNode.querySelector('.talep-sonuc');
  s.textContent = 'Örnek site, talebiniz gönderilmedi. Gerçek sitede talep işletmenin e-postasına gider, bildirimi telefonundaki e-posta uygulamasına düşer.';
  var c = document.querySelector('.sabit-cubuk');
  s.style.scrollMarginBottom = ((c ? c.offsetHeight : 0) + 16) + 'px'; // alttaki sabit çubuğun üstünde kalsın
  s.scrollIntoView({ block: 'nearest' });
});
