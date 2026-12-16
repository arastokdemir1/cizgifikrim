---
title: "ArGe: sinek beyninden öğrenen, büyüyebilen bir beyin"
description: "ArGe, sinek bağlantı haritalarını test sahası olarak kullanan küçük bir araştırma. Doğrulanmış iki sonucu ve açık sorunları dikkatle anlatıyoruz."
date: 2026-12-16
etiket: ArGe
v5Js: ['blog-video']
okuma: 4
kapakOg: /assets/v1/img/og/blog-arge.png
kapak: src/assets/img/blog/arge-kapak.png
kapakAlt: "Kaçış deneyinin sonuç grafiği: gerçek devre, bağlantıları karıştırılmış kontrol ve rastgele ağlar için kaçış oranı ile yanlış alarm oranı"
---
<p class="ozet">ArGe, yapay zekâ üzerine küçük bir araştırma çalışması. Büyük bir dil modeli kullanmayan, yerel öğrenme kurallarıyla çalışan bir yapay beyni adım adım büyütmeyi deniyoruz. Bu yazıda şimdiye kadar doğrulanan iki sonucu ve çözemediğimiz sorunları olduğu gibi anlatıyoruz.</p>

## Ne yapıyoruz?

ArGe, atımlı (spiking) nöronlardan kurulu bir yapay beyin üzerinde çalışan küçük bir araştırma laboratuvarı. Atımlı nöron, bilgiyi sürekli sayılarla değil, canlı nöronlardaki gibi kısa elektrik atımlarıyla ileten bir model. Sistemde büyük dil modeli yok; geri yayılımla (hatayı geriye doğru dağıtarak) eğitim de yok. Öğrenme, her bağlantının kendi yerinde uygulanan yerel kurallarla yapılıyor.

Uzun vadeli hedef, adım adım büyüyebilen genel bir beyin kurmak: yeni bir yetenek, eski yetenekler dondurulup üzerine yeni bir bölge takılarak eklenecek.

Sinek beyni burada yalnız bir **test sahası**. Sinek bağlantı haritaları (konnektom: her nöronun hangi nöronlara bağlı olduğunu gösteren harita) iyi bilindiği ve sinek davranışları küçük, ölçülebilir görevlere ayrılabildiği için seçildi. Hedef bir sinek taklidi yapmak değil.

## Nasıl dikkatli davranıyoruz?

- **Ön kayıt:** Ölçüt ve karar kuralı koşudan önce yazılır, özeti alınır. Sonuç görüldükten sonra değiştirilmez.
- **Karşılaştırma tabanı:** "Öğrendi" ancak rastgele, karıştırılmış ya da öğrenmesiz bir tabana karşı kanıt varsa yazılır.
- **Yeni ağlarda doğrulama:** Ayar yapılan ağlar ile sonucun raporlandığı ağlar ayrıdır.
- **Başarısızlıklar da yazılır:** Durdurulan denemeler ve geri çekilen iddialar sonuç belgelerinin parçasıdır.

## İki doğrulanmış sonuç

### Gerçek sinek devresi, karıştırılmış kopyasından daha iyi kaçıyor

Soru şuydu: Bağlantı haritasından çıkarılan kaçış devresi, bağlantıları karıştırılmış kopyalarından daha iyi kaçıyor mu? Karıştırılmış kopyada nöronlar ve bağlantı sayıları aynı, ama kimin kimle bağlandığı karıştırılmış. Simüle edilen bir arenada yaklaşan bir cisimden ne zaman ve hangi yöne kaçılacağına devre karar veriyor; eşik ya da yön kuralı yazılmıyor.

Male CNS (erkek sinek merkezi sinir sistemi bağlantı haritası) devresinde kaçış oranı **0.71**, bağlantıları karıştırılmış kontrolde **0.51** çıktı.

Sınırı da yazıyoruz: Elle yazılmış basit bir eşik kuralı 0.91 kaçış oranı veriyor, yani mutlak başarı düşük. Ayrıca "ayarsız çalışıyor" iddiası bu veri için geçerli değil: önceden konan ölçekte gerçek devre aşırı uyarılıyor ve kontrolden kötü sonuç veriyor (kaçış 0.24'e karşı 0.52). Sonuç, ayarlanmış kazanç altında geçerli.

### Beyin, iki denemede tehlikeli kokuyu öğreniyor

Soru: Sineğin koku öğrenmesinden sorumlu bölgesinin (mantar cisimciği) devresi, iki ceza denemesinden sonra cezalı kokuyu güvenli kokudan ayırt edebiliyor mu?

Öğrenen kolda tercih puanı eğitimden önce −0.03, ilk denemeden sonra 0.56, ikinci denemeden sonra **0.84** oldu. Eşleşmemiş ve eğitimsiz kontroller −0.03'te kaldı. Öğrenen kol 10 ağın 10'unda önde. Ön kayıtlı birincil ölçüt geçildi.

Sınırı: Asıl hedef tek denemede öğrenmeydi ve bu gösterilemedi. Deney, iki denemeyle yeniden tanımlanarak yapıldı.

<figure class="video-kutu" data-blog-video>
  <div class="video-kutu__sahne">
    <video muted loop playsinline controls preload="metadata" poster="/assets/v1/img/blog/mbh_iki_ceza_kare.png" aria-label="Mantar cisimciği devresi: iki cezadan sonra aynı test, solda öğrenen kol, sağda eşleşmemiş kontrol" width="800" height="450"><source src="/assets/v1/video/blog/mbh_iki_ceza_ornek.mp4" type="video/mp4"></video>
  </div>
  <button type="button" class="video-dugme" aria-pressed="false" hidden>Oynat</button>
  <figcaption>Örnek video: tek bir ağda (ağ 0, çift 2) iki cezadan sonraki aynı test. Solda öğrenen kol (koku ile ceza birlikte), sağda eşleşmemiş kontrol (aynı koku ve ceza, ayrı zamanlarda). Veri: Male CNS (Berg ve ark. 2026, CC BY 4.0); koku yanıtları DoOR (Münch ve Galizia 2016, CC BY-SA 4.0).</figcaption>
</figure>

## Açık sorunlar

- **Tek denemede öğrenme gösterilemedi.** Dört pilotta tek denemelik yanıt düşüşü %5–13'te kaldı, hedef %20'ydi.
- **Eve dönüş ölçütü geçilmedi.** Yön bulma deneyinde (kat edilen yoldan eve dönüş yönünü hesaplama) en iyi kol 3.12 cm hata verdi; ölçüt ≤ 2.74 cm ve en az 10/12 ağdı, 8/12 ağ geçti.

    <figure class="video-kutu" data-blog-video>
      <div class="video-kutu__sahne">
        <video muted loop playsinline controls preload="metadata" poster="/assets/v1/img/blog/pusula_e3_kare.png" aria-label="Pusula deneyi: öğrenilen düzeltme haritalı halka pusulası, kapalı kontrol ve ideal kontrol yan yana" width="800" height="450"><source src="/assets/v1/video/blog/pusula_e3_ornek.mp4" type="video/mp4"></video>
      </div>
      <button type="button" class="video-dugme" aria-pressed="false" hidden>Oynat</button>
      <figcaption>Örnek video: tek bir ağ ve dizi (ağ 0, dizi 0). Soldan sağa: öğrenilen düzeltme haritalı halka pusulası, hedef yeri belleğe yazılmayan kapalı kontrol, gerçek yönü bilen ideal kontrol. Veri: Male CNS merkezi kompleks verisi (CC BY 4.0); pusula ve yol tümleci bileşenleri ekibin kendi sentetik modelidir.</figcaption>
    </figure>

- **Kaçış görevinin mutlak başarısı düşük.** Devreler %45–71 aralığında, elle yazılmış kural 0.91.
- **Az sayıda ağ.** Birçok sonuç 6–23 ağa dayanıyor; ağlar bağımsız hayvan değil, aynı devrenin farklı rastgele gerçekleşmeleri.
- **Her şey simülasyonda.** Sonuçlar gerçek bir sinekle ya da fiziksel bir bedenle karşılaştırılmadı.

Bu başarısızlıklar gizlenecek kusurlar değil, sonraki deneylerin girdisi.

## Bu yazı neye dayanıyor?

Yazı, projenin herkese açık GitHub sayfasındaki sonuç özetine dayanıyor. O depo yalnızca tanıtım ve sonuç özetidir; kaynak kod, parametre dosyaları, ham veri ve bağlantı haritası türevi tablolar içermez.

<p class="yazi-cta"><a class="btn btn--line" href="https://github.com/arastokdemir1/arge-noroplastik-beyin" target="_blank" rel="noopener">Proje sayfası (GitHub) <span aria-hidden="true">→</span></a></p>

<p class="atif"><strong>Veri atfı.</strong> Kapaktaki grafik ve yazıdaki Male CNS sayıları, Male CNS v1.0 (erkek sinek merkezi sinir sistemi bağlantı haritası, lisans CC BY 4.0) verisinden hesaplanan sonuçlardır; veri üzerinde bu laboratuvar tarafından işleme yapılmıştır (devre çıkarımı, ağırlık ölçekleme, simülasyon). Atıf: Berg ve ark. (2026), "Sexual dimorphism in the complete Drosophila male central nervous system connectome", <em>Cell</em> 189(18):5504–5526.e15, doi:10.1016/j.cell.2026.08.015. Mantar cisimciği örnek videosu: Male CNS (Berg ve ark. 2026, CC BY 4.0); koku yanıtları DoOR (Münch ve Galizia 2016, CC BY-SA 4.0). Eve dönüş örnek videosu: Male CNS merkezi kompleks verisi (CC BY 4.0); pusula ve yol tümleci bileşenleri ekibin kendi sentetik modelidir. DoOR: DoOR.data (Münch ve Galizia), lisans CC BY-SA 4.0; Münch ve Galizia (2016), <em>Sci Rep</em> 6:21841.</p>
