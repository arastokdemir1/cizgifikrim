/* Mağaza Radarı: DEMO KATMANI (demo-katman.js) — tek dosya, bağımlılık yok.
   Panel JS'inden ÖNCE yüklenir. Panelin /api/* çağrılarını tarayıcı içinde cevaplar; ağa HİÇBİR istek göndermez.
   Panel dosyası (air-26b index.html) DEĞİŞMEZ; demo yalnız bu katmanın yüklenmesiyle açılır (window.__MR_DEMO).
   Veri: sabit tohumlu sentetik küme (ornek-magaza-NNN.example); tarihler tarayıcının bugününe göre göreli (liste bayatlamaz).
   Sözleşme: demo-katman-README.md. */
(function (g) {
  "use strict";
  var BETIK = null; try { BETIK = g.document && g.document.currentScript; } catch (e) { BETIK = null; }
  function oz(a, v) { try { var x = BETIK && BETIK.getAttribute(a); return x ? x : v; } catch (e) { return v; } }
  var AYAR = {
    kayitUrl: oz("data-kayit-url", "/magaza-radari/#hesap"),     /* "Hesap oluştur" bağlantısı (üst pencere) */
    baslangic: oz("data-baslangic", "magazalar"),                /* açılış sayfası: genel | yeni | magazalar | disa-aktar | plan | hesap | ayarlar */
    onek: "mrdemo:",                                             /* depolama anahtarı öneki (gerçek panelle çakışmaz) */
    gecikmeMs: 90                                                /* iskelet görünsün diye küçük yapay gecikme */
  };
  var SAYFALAR = { genel: "#/", yeni: "#/yeni", magazalar: "#/magazalar", "disa-aktar": "#/disa-aktar", plan: "#/plan", hesap: "#/hesap", uyelik: "#/hesap", ayarlar: "#/ayarlar" };

  /* ---------- tarih yardımcıları (UTC gün; tarayıcı bugününe göre) ---------- */
  function bugunIso() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function gunEkle(iso, n) { var d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function gunFark(a, b) { return Math.round((new Date(a + "T00:00:00Z") - new Date(b + "T00:00:00Z")) / 86400000); }

  /* ---------- sabit tohumlu veri ---------- */
  function tohum(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var ALTYAPI = ["Shopify", "Ticimax", "İkas", "IdeaSoft", "WooCommerce", "T-Soft"];
  var SEKTOR = ["moda", "kozmetik", "ev", "gıda", "elektronik", "spor", "bebek", "takı"];
  var SEHIR = ["İstanbul", "İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Kocaeli", "Konya", "Eskişehir", null];
  var ROL = ["info", "destek", "satis", "iletisim", "musteri"];
  var YENILIK_TANIM = "Yeni mağaza: alan adı, radarın tespitinden en fazla 60 gün önce kaydedilmiş mağazadır. Muhtemelen yeni: mağaza içi ilk içerik tarihi son 60 gün içinde olan mağazadır. Tarihler kamuya açık kayıtlardan alınır; kesinlik garanti edilmez.";
  var KANALLAR = ["eposta", "telefon", "whatsapp", "adres"];
  var SIRALA = ["ilk_gorulme:desc", "ilk_gorulme:asc", "alan_adi:asc", "alan_adi:desc", "altyapi:asc", "sektor:asc", "sehir:asc"];
  var N = 140, GUN_ARALIK = 45;
  var MAG = null, BUGUN = null, MN = false; /* MN: "mağaza olmayanları göster" tercihi (varsayılan gizle); yalnız bellekte, ağa çıkmaz */

  function veriUret(bugun) {
    var r = tohum(20261221), liste = [];
    for (var i = 1; i <= N; i++) {
      var no = ("00" + i).slice(-3), ad = "ornek-magaza-" + no + ".example";
      var gun = Math.floor(Math.pow(r(), 1.15) * GUN_ARALIK), ilk = gunEkle(bugun, -gun);
      var u = r(), yenilik = u < 0.27 ? "yeni" : u < 0.62 ? "muhtemelen_yeni" : "diger";
      var kayit = gunEkle(ilk, yenilik === "yeni" ? -Math.floor(5 + r() * 40) : -Math.floor(61 + r() * 600));
      var icerik = yenilik === "diger" ? gunEkle(ilk, -Math.floor(70 + r() * 200)) : gunEkle(ilk, -Math.floor(r() * 12));
      var kur = r() < 0.46, e = r() < 0.62, t = r() < 0.55 || (!e), w = r() < 0.12;
      var turler = []; if (e) turler.push("eposta"); if (t) turler.push("telefon"); if (w) turler.push("whatsapp");
      var kk = [], gizli = [];
      if (kur) {
        if (e) kk.push({ tur: "eposta", deger: ROL[Math.floor(r() * ROL.length)] + "@" + ad, alt_tur: "rol", kaynak_url: "https://" + ad + "/iletisim" });
        /* telefon maskeli: gerçek bir numaraya denk gelmesin. İkinci r() yalnız rastgele dizi kaymasın diye çekilir. */
        if (t) kk.push({ tur: "telefon", deger: (r() < 0.5 ? "0850" : "0212") + " ••• •• " + (r(), ("0" + Math.floor(r() * 100)).slice(-2)), alt_tur: "sabit", kaynak_url: "https://" + ad + "/iletisim" });
        if (!kk.length) kur = false;
      } else if (e && r() < 0.5) gizli.push({ tur: "eposta", alt: "kisi" });
      else if (t && r() < 0.5) gizli.push({ tur: "telefon", alt: "cep" });
      var kanalTur = turler.slice(); if (r() < 0.2) kanalTur.push("adres");
      var onizleme = kk.length ? kk.slice(0, 2).map(function (k) { return { tur: k.tur, deger: k.deger }; }) : null;
      var alt = ALTYAPI[Math.floor(r() * ALTYAPI.length)], sek = SEKTOR[Math.floor(r() * SEKTOR.length)], seh = SEHIR[Math.floor(r() * SEHIR.length)];
      /* Shopify vitrinine istek atılmaz: iletişim (satış sayfasıyla aynı), sektör, şehir ve mağaza yaşı bilinmez; üründeki gibi "yeni" sayılmaz. Yukarıdaki r() çağrıları yine yapılır. */
      var sh = alt === "Shopify"; if (sh) { kur = false; kk = []; gizli = []; kanalTur = []; onizleme = null; sek = null; seh = null; yenilik = "diger"; kayit = null; icerik = null; }
      liste.push({ id: ad, alan_adi: ad, altyapi: alt, sektor: sek, sehir: seh,
        ilk_gorulme: ilk, etiketler: [], kurumsal_iletisim: kur ? "dogrulandi" : "dogrulanmadi", on_izleme: onizleme, kanal_turleri: kanalTur, kurumsal_kanallar: kk,
        iletisim_sayfasi_url: sh ? null : "https://" + ad + "/iletisim", iletisim_sayfasi_mi: !sh, gizli_kanallar: gizli, yenilik: yenilik, kayit_tarihi: kayit, ilk_icerik_tarihi: icerik });
    }
    /* örnek kapsamı garanti: kişi ifadeli (gizli) kanal en az bir mağazada */
    if (!liste.some(function (m) { return m.gizli_kanallar.length; })) { var g1 = liste.slice(3).filter(function (m) { return m.altyapi !== "Shopify"; })[0]; g1.kurumsal_kanallar = []; g1.on_izleme = null; g1.kurumsal_iletisim = "dogrulanmadi"; g1.gizli_kanallar = [{ tur: "eposta", alt: "kisi" }]; }
    /* sentetik "mağaza değil" siteler (hizmet/kurum): gizle anahtarını göstermek için. Shopify'dan kopyalanmaz (orada sektör bilinmez). */
    var ornekler = liste.filter(function (m) { return m.altyapi !== "Shopify"; });
    for (var k = 0; k < 9; k++) { var c = JSON.parse(JSON.stringify(ornekler[k])), a2 = "ornek-kurum-00" + (k + 1) + ".example"; c.id = a2; c.alan_adi = a2; c.sektor = "magaza-degil"; c.iletisim_sayfasi_url = "https://" + a2 + "/iletisim"; c.ilk_gorulme = gunEkle(bugun, -(k % 3)); liste.push(c); }
    return liste;
  }
  function tumu() { var b = bugunIso(); if (!MAG || BUGUN !== b) { BUGUN = b; MAG = veriUret(b); } return MAG; }
  function veri() { var t = tumu(); return MN ? t : t.filter(function (m) { return m.sektor !== "magaza-degil"; }); }
  function mnGizlenen() { return MN ? 0 : tumu().length - veri().length; }
  function mnEk(r) { if (r && r.durum === 200 && r.govde && typeof r.govde === "object") { r.govde.mn_goster = MN; r.govde.mn_gizlenen = mnGizlenen(); } return r; }
  function kopya(m) { return JSON.parse(JSON.stringify(m)); }

  /* ---------- API cevapları ---------- */
  function hata(durum, kod, mesaj) { return { durum: durum, govde: { hata: kod, mesaj: mesaj } }; }
  function tamam(j) { return { durum: 200, govde: j }; }
  var DEMO_MESAJ = "Örnek görünüm. Bu işlem hesap açınca çalışır.";
  function vz() { return new Date(Date.now() - 36 * 60000).toISOString().replace(/\.\d+Z$/, "Z"); }
  function ornekGeriBildirim() {
    var t = function (dk) { return new Date(Date.now() - dk * 60000).toISOString().replace(/\.\d+Z$/, "Z"); };
    return [{ id: 1, yon: "uye", metin: "Mağazaları sektöre göre toplu indirebilir miyim?", konu: "soru", zaman: t(26 * 60) }, { id: 2, yon: "yonetim", metin: "Evet: Mağazalar sayfasında Sektör süzgecini seçin, sonra Dışa Aktar'dan CSV indirin.", konu: null, zaman: t(25 * 60) }];
  }
  function ben() {
    var b = veri() && BUGUN, bit = gunEkle(b, 23), ay = b.slice(0, 7), ayB = gunEkle(ay + "-01", 32).slice(0, 7) + "-01";
    return { eposta: "demo@ornek.example", rol: "musteri", yonetici: false, geri_bildirim_okunmamis: 0, geri_bildirim_yonetici_okunmamis: 0, durum: "aktif", erisim: true, plan: "radar", bitis: bit, ek_sure_bitis: null, kalan_gun: 23, yenileme_yaklasiyor: false, erken_kayit: false,
      iptal_edildi: false, erisim_bitis: bit, otomatik_yenileme: false, abonelik_durumu: "aktif", satin_al_linki: null, abonelik_modu: "baglanti", varsayilan_sayfa: "panel",
      kupon_kodu: null, kupon_gecerli_bitis: null, erken_fiyat: null, bekleyen_odeme: null, indirme: { kullanilan: 1240, limit: 10000, ay: ay, ay_bitis: ayB } };
  }
  function planlar() { return { planlar: [
    { anahtar: "baslangic", ad: "Başlangıç", tutar: 249, erken_tutar: null, satin_al_linki: null },
    { anahtar: "radar", ad: "Radar", tutar: 399, eski_tutar: 749, erken_tutar: null, satin_al_linki: null },
    { anahtar: "ajans", ad: "Ajans", tutar: 1499, erken_tutar: null, satin_al_linki: null }] }; }
  function yasal() { var m = "Bu bir örnek görünümdür; yasal metinler hesap açılırken gösterilir."; return { kvkk_aydinlatma: { etiket: "Örnek", baslik: "KVKK aydınlatma metni", metin: m, url: "https://cizgifikrim.net/magaza-radari/gizlilik-kvkk/" }, kosullar: { etiket: "Örnek", baslik: "Mesafeli satış ve abonelik koşulları", metin: m, url: "https://cizgifikrim.net/magaza-radari/mesafeli-satis-sozlesmesi/" } }; }
  function csvDurum() { var b = BUGUN; return { ay: b.slice(0, 7), limit: 10000, kullanilan: 1240, kalan: 8760 }; }

  function dag(l, a) { var o = {}; l.forEach(function (m) { if (m[a]) o[m[a]] = (o[m[a]] || 0) + 1; }); return Object.keys(o).map(function (k) { return { ad: k, adet: o[k] }; }).sort(function (x, y) { return y.adet - x.adet || (x.ad < y.ad ? -1 : 1); }); }
  function parcala(q) { var o = {}; String(q || "").replace(/^\?/, "").split("&").forEach(function (p) { if (!p) return; var i = p.indexOf("="), k = i < 0 ? p : p.slice(0, i), v = i < 0 ? "" : p.slice(i + 1); try { o[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, " ")); } catch (e) { } }); return o; }
  function tamSayi(v, d, en, ek) { var n = parseInt(v, 10); if (!(n >= en)) return d; return n > ek ? ek : n; }
  function suz(q, bas, bit, tur) {
    var s = String(q.q || "").trim().toLowerCase();
    return veri().filter(function (m) {
      return (!q.altyapi || m.altyapi === q.altyapi) && (!q.sektor || m.sektor === q.sektor) && (!q.sehir || m.sehir === q.sehir) && (!q.kanal || m.kanal_turleri.indexOf(q.kanal) >= 0)
        && (!bas || m.ilk_gorulme >= bas) && (!bit || m.ilk_gorulme <= bit) && (!s || m.alan_adi.indexOf(s) >= 0) && (!tur || m.yenilik === tur);
    });
  }
  function sirala(l, sr) {
    var p = (SIRALA.indexOf(sr) >= 0 ? sr : SIRALA[0]).split(":"), k = p[0], ters = p[1] === "desc";
    var c = l.slice().sort(function (a, b) {
      var x = a[k], y = b[k];
      if (x == null && y == null) return a.alan_adi < b.alan_adi ? -1 : 1; if (x == null) return 1; if (y == null) return -1;
      x = String(x); y = String(y);
      var s = x < y ? -1 : x > y ? 1 : 0; if (s === 0) return a.alan_adi < b.alan_adi ? -1 : 1; return ters ? -s : s;
    });
    return { liste: c, sirala: p.join(":") };
  }
  function sayfala(l, q, ek) {
    var boyut = tamSayi(q.boyut, 25, 1, 100), sayfa = tamSayi(q.sayfa, 1, 1, 1000), r = { veri_zamani: vz(), toplam: l.length, sayfa: sayfa, boyut: boyut, magazalar: l.slice((sayfa - 1) * boyut, sayfa * boyut).map(kopya) };
    Object.keys(ek || {}).forEach(function (k) { r[k] = ek[k]; }); return r;
  }
  function epostaSay(l) { return l.filter(function (m) { return m.kurumsal_iletisim === "dogrulandi" && m.kanal_turleri.indexOf("eposta") >= 0; }).length; }
  function genelBakis() {
    var b = veri() && BUGUN, hepsi = veri(), yk = function (m) { return m.yenilik === "yeni"; }, mk = function (m) { return m.yenilik === "muhtemelen_yeni"; };
    var say = function (bas, bit, f) { return hepsi.filter(function (m) { return m.ilk_gorulme >= gunEkle(b, -bas) && m.ilk_gorulme <= gunEkle(b, -bit) && f(m); }).length; };
    function seri(f) { var s = []; for (var i = 29; i >= 0; i--) { var d = gunEkle(b, -i); s.push({ gun: d, adet: hepsi.filter(function (m) { return m.ilk_gorulme === d && f(m); }).length }); } return s; }
    var son30 = hepsi.filter(function (m) { return m.ilk_gorulme >= gunEkle(b, -29) && m.yenilik !== "diger"; });
    var son = sirala(hepsi.filter(function (m) { return m.yenilik !== "diger"; }), "ilk_gorulme:desc").liste.slice(0, 10).map(kopya);
    return { veri_zamani: vz(),
      kpi: { toplam_magaza: hepsi.length, bugun_yeni: say(0, 0, yk), bugun_muhtemelen_yeni: say(0, 0, mk), son7_yeni: say(6, 0, yk), son7_muhtemelen_yeni: say(6, 0, mk), onceki7_yeni: say(13, 7, yk),
        son30_yeni: say(29, 0, yk), son30_muhtemelen_yeni: say(29, 0, mk), diger_magaza: hepsi.filter(function (m) { return m.yenilik === "diger"; }).length,
        kurumsal_iletisimli: hepsi.filter(function (m) { return m.kurumsal_iletisim === "dogrulandi"; }).length, kurumsal_eposta_magaza: epostaSay(hepsi) },
      seri: seri(yk), seri_muhtemelen_yeni: seri(mk), tanim: YENILIK_TANIM, yenilik_bilinmiyor: false,
      dagilim: { altyapi: dag(son30, "altyapi"), sektor: dag(son30, "sektor"), sehir: dag(son30, "sehir") }, etiketler: [], son_tespitler: son };
  }
  function yeniMagazalar(q) {
    var b = veri() && BUGUN, bit = q.bitis || b, bas = q.baslangic || gunEkle(b, -6);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(bas) || !/^\d{4}-\d{2}-\d{2}$/.test(bit)) return hata(400, "gecersiz_parametre", "Tarih YYYY-AA-GG biçiminde olmalı.");
    if (bas > bit) { var t = bas; bas = bit; bit = t; }
    if (gunFark(bit, bas) > 29) bas = gunEkle(bit, -29);
    var tur = ["yeni", "muhtemelen_yeni", "yeni_ve_muhtemelen_yeni", "diger"].indexOf(q.tur) >= 0 ? q.tur : "yeni_ve_muhtemelen_yeni";
    var hepsi = suz(q, bas, bit, ""), say = { yeni: 0, muhtemelen_yeni: 0, diger: 0 };
    hepsi.forEach(function (m) { say[m.yenilik]++; });
    var l = hepsi.filter(function (m) { return tur === "yeni_ve_muhtemelen_yeni" ? m.yenilik !== "diger" : m.yenilik === tur; });
    var s = sirala(l, q.sirala || "ilk_gorulme:desc");
    var r = sayfala(tur === "diger" ? [] : s.liste, q, { baslangic: bas, bitis: bit, tur: tur, sayilar: say, tanim: YENILIK_TANIM, sirala: s.sirala, kurumsal_eposta_sayisi: epostaSay(l) });
    if (tur === "diger") { r.toplam = l.length; r.yonlendirme = "magazalar"; }
    return tamam(r);
  }
  function magazalar(q) {
    var l = suz(q, q.ilk_gorulme_bas, q.ilk_gorulme_bit, ["yeni", "muhtemelen_yeni", "diger"].indexOf(q.tur) >= 0 ? q.tur : "");
    var s = sirala(l, q.sirala || "ilk_gorulme:desc");
    return tamam(sayfala(s.liste, q, { sirala: s.sirala, kurumsal_eposta_sayisi: epostaSay(l) }));
  }
  function filtre() {
    var hepsi = veri(), ozet = {};
    KANALLAR.forEach(function (t) { ozet[t] = hepsi.filter(function (m) { return m.kanal_turleri.indexOf(t) >= 0; }).length; });
    ["eposta", "telefon"].forEach(function (t) { ozet["kurumsal_" + t] = hepsi.filter(function (m) { return m.kurumsal_kanallar.some(function (k) { return k.tur === t; }); }).length; });
    return { veri_zamani: vz(), altyapi: dag(hepsi, "altyapi"), sektor: dag(hepsi, "sektor"), sehir: dag(hepsi, "sehir"), kanal: KANALLAR.slice(), kanal_ozeti: ozet, sirala: SIRALA.slice() };
  }
  function csvBilgi(q) {
    var n = suz(q, q.ilk_gorulme_bas, q.ilk_gorulme_bit, ["yeni", "muhtemelen_yeni", "diger"].indexOf(q.tur) >= 0 ? q.tur : "").length, c = csvDurum();
    return { veri_zamani: vz(), satir: n, ay: c.ay, limit: c.limit, kullanilan: c.kullanilan, kalan: c.kalan, indirilecek: n, yeni_say: n, kismi: false, indirilebilir: n > 0 };
  }

  /* Tek giriş: (yontem, yol[?sorgu], govdeMetni) -> { durum, govde } | null (tanınmayan). Ağa çıkmaz. */
  var ENGEL_POST = /^\/api\/(panel\/csv|panel\/geri-bildirim|odeme-baglantisi|abonelik\/(iptal|yeniden-baslat)|sifre-degistir|hesap\/sil|sabah-eposta|giris|kayit|sifre-[a-z-]+|yonetici\/[a-z-]+)$/;
  function api(yontem, url, govde) {
    var i = url.indexOf("?"), yol = i < 0 ? url : url.slice(0, i), q = parcala(i < 0 ? "" : url.slice(i + 1)); yontem = String(yontem || "GET").toUpperCase();
    var onceki = MN, gecici = yontem === "GET" && (q.mn === "1" || q.mn === "0"); if (gecici) MN = q.mn === "1";
    try { var r = api2(yontem, yol, q, govde); return /^\/api\/(ben|panel\/(durum|magazalar|yeni-magazalar|genel-bakis|filtre-secenekleri|csv-bilgi|tercih))$/.test(yol) ? mnEk(r) : r; } finally { if (gecici) MN = onceki; }
  }
  function api2(yontem, yol, q, govde) {
    if (yontem === "GET") {
      switch (yol) {
        case "/api/ben": return tamam(ben());
        case "/api/planlar": return tamam(planlar());
        case "/api/yasal": return tamam(yasal());
        case "/api/erken-kontenjan": return tamam({ dolu: 10, toplam: 10, acik: false });
        case "/api/sabah-eposta": return tamam({ acik: true, filtre: null, son_gonderim: null });
        case "/api/panel/durum": return tamam({ hazir: true, veri_zamani: vz(), magaza_sayisi: veri().length, plan: "radar", ozellikler: { csv: true, listeler: false, alarmlar: false }, csv: csvDurum() });
        case "/api/panel/genel-bakis": return tamam(genelBakis());
        case "/api/panel/yeni-magazalar": return yeniMagazalar(q);
        case "/api/panel/magazalar": return magazalar(q);
        case "/api/panel/filtre-secenekleri": return tamam(filtre());
        case "/api/panel/csv-bilgi": return tamam(csvBilgi(q));
        case "/api/panel/geri-bildirim": return tamam({ mesajlar: ornekGeriBildirim(), okunmamis: 0, durum: "acik", sonraki: null });
        case "/api/panel/magaza": { var m = veri().filter(function (x) { return x.alan_adi === q.alan_adi; })[0]; return m ? tamam({ veri_zamani: vz(), magaza: kopya(m) }) : hata(404, "bulunamadi", "Bu alan adı kayıtlı değil."); }
      }
      return null;
    }
    if (yontem === "POST") {
      if (yol === "/api/panel/tercih") { var j = null; try { j = JSON.parse(govde || "{}"); } catch (e) { j = null; } if (!j || typeof j.mn_goster !== "boolean") return hata(400, "gecersiz_parametre", "Geçersiz değer."); MN = j.mn_goster; return tamam({ mn_goster: MN }); }
      if (yol === "/api/cikis" || yol === "/api/panel/geri-bildirim/okundu" || yol === "/api/panel/huni") return { durum: 204, govde: null };
      if (ENGEL_POST.test(yol)) return { durum: 403, govde: { hata: "demo", mesaj: DEMO_MESAJ }, engel: true };
    }
    return null;
  }

  /* ---------- depolama: önekli sarmalayıcı (gerçek panel anahtarlarıyla çakışmaz) ---------- */
  function depoSar(ad) {
    var gercek = null, bellek = {};
    try { gercek = g[ad]; gercek.getItem("x"); } catch (e) { gercek = null; }
    var o = {
      getItem: function (k) { k = String(k); try { if (gercek) { var v = gercek.getItem(AYAR.onek + k); return v === undefined ? null : v; } } catch (e) { } return Object.prototype.hasOwnProperty.call(bellek, k) ? bellek[k] : null; },
      setItem: function (k, v) { k = String(k); v = String(v); bellek[k] = v; try { if (gercek) gercek.setItem(AYAR.onek + k, v); } catch (e) { } },
      removeItem: function (k) { k = String(k); delete bellek[k]; try { if (gercek) gercek.removeItem(AYAR.onek + k); } catch (e) { } },
      clear: function () { bellek = {}; try { if (gercek) Object.keys(gercek).filter(function (x) { return x.indexOf(AYAR.onek) === 0; }).forEach(function (x) { gercek.removeItem(x); }); } catch (e) { } },
      key: function (n) { var l = Object.keys(bellek); return l[n] === undefined ? null : l[n]; }
    };
    Object.defineProperty(o, "length", { get: function () { return Object.keys(bellek).length; } });
    return o;
  }

  /* ---------- Response benzeri nesne ---------- */
  function yanit(d) {
    var metin = d.govde === null || d.govde === undefined ? "" : JSON.stringify(d.govde);
    return { ok: d.durum >= 200 && d.durum < 300, status: d.durum, statusText: "", headers: { get: function (a) { return /^content-type$/i.test(a) ? "application/json" : null; } }, text: function () { return Promise.resolve(metin); }, json: function () { return Promise.resolve(metin ? JSON.parse(metin) : null); } };
  }
  var REDDEDILEN = [];
  function reddet(neden, url) { try { REDDEDILEN.push({ neden: neden, url: String(url).slice(0, 120) }); } catch (e) { } }
  function demoFetch(girdi, o) {
    var url = typeof girdi === "string" ? girdi : (girdi && girdi.url) || "", yontem = (o && o.method) || (girdi && girdi.method) || "GET";
    if (typeof url !== "string" || url.charAt(0) !== "/" || url.charAt(1) === "/" || url.indexOf("/api/") !== 0) { reddet("dis-ya-da-bilinmeyen", url); return Promise.reject(new TypeError("Demo: bu istek engellendi.")); }
    var d = api(yontem, url, o && typeof o.body === "string" ? o.body : "");
    if (!d) { reddet("tanimsiz-uc", url); return Promise.resolve(yanit(hata(404, "yok", "Bu uç demoda yok."))); }
    if (d.engel) bildir();
    return new Promise(function (coz) { g.setTimeout(function () { coz(yanit(d)); }, AYAR.gecikmeMs); });
  }

  /* ---------- DOM: bilgi notu, çıkış düğmesi → "Hesap oluştur", dış bağlantılar ---------- */
  var NOT_EL = null, NOT_ZAMAN = 0;
  function kayitaGit() { try { g.open(AYAR.kayitUrl, "_top"); } catch (e) { g.location.href = AYAR.kayitUrl; } }
  /* Stil yalnız CSSOM ile (el.style.setProperty): <style> elemanı / setAttribute("style") yok; CSP style-src'den etkilenmez. */
  function st(el, o) { Object.keys(o).forEach(function (k) { try { el.style.setProperty(k, o[k]); } catch (e) { } }); }
  var ST_NOT = { "box-sizing": "border-box", position: "fixed", left: "50%", bottom: "16px", transform: "translateX(-50%)", "z-index": "1000", width: "max-content", "max-width": "min(92vw,520px)", display: "flex", "flex-wrap": "wrap", "align-items": "center", gap: "4px 12px", padding: "10px 12px 10px 16px", "border-radius": "12px", background: "var(--ink,#0A0A0A)", color: "var(--bg,#fff)", font: "500 14px/20px var(--font,system-ui,sans-serif)", "box-shadow": "0 8px 24px rgba(10,10,10,.18)" };
  var ST_DUGME = { display: "inline-flex", "align-items": "center", "justify-content": "center", "min-height": "44px", "min-width": "44px", padding: "0 12px", border: "0", "border-radius": "8px", background: "transparent", color: "inherit", font: "inherit", "font-weight": "600", "text-decoration": "underline", cursor: "pointer" };
  function odak(el) { el.addEventListener("focus", function () { try { if (el.matches(":focus-visible")) { el.style.setProperty("outline", "2px solid currentColor"); el.style.setProperty("outline-offset", "2px"); } } catch (e) { } }); el.addEventListener("blur", function () { el.style.removeProperty("outline"); el.style.removeProperty("outline-offset"); }); }
  function bildir(metin) {
    var d = g.document; if (!d || !d.body) return;
    if (!NOT_EL) {
      NOT_EL = d.createElement("div"); NOT_EL.className = "mrd-not"; st(NOT_EL, ST_NOT); NOT_EL.setAttribute("role", "status"); NOT_EL.setAttribute("aria-live", "polite");
      var y = d.createElement("span"); y.className = "mrd-yazi"; st(y, { flex: "1 1 220px" }); NOT_EL.appendChild(y);
      var ak = d.createElement("span"); ak.className = "mrd-act"; st(ak, { display: "flex", flex: "none", "margin-left": "auto" }); NOT_EL.appendChild(ak);
      var a = d.createElement("a"); a.href = AYAR.kayitUrl; a.target = "_top"; a.textContent = "Hesap oluştur"; st(a, ST_DUGME); odak(a); ak.appendChild(a);
      var k = d.createElement("button"); k.type = "button"; k.setAttribute("aria-label", "Notu kapat"); k.textContent = "Kapat"; st(k, ST_DUGME); odak(k); k.addEventListener("click", function () { notuKapat(); }); ak.appendChild(k);
    }
    NOT_EL.firstChild.textContent = metin || "Örnek görünüm: hesap açınca çalışır.";
    if (!NOT_EL.parentNode) d.body.appendChild(NOT_EL);
    var z = ++NOT_ZAMAN; g.setTimeout(function () { if (z === NOT_ZAMAN) notuKapat(); }, 7000);
  }
  function notuKapat() { if (NOT_EL && NOT_EL.parentNode) NOT_EL.parentNode.removeChild(NOT_EL); }
  function cikisDuzelt() {
    var d = g.document; if (!d) return;
    ["cikis-ust", "cikis"].forEach(function (id) {
      var e = d.getElementById(id); if (!e) return;
      if (e.getAttribute("aria-label") !== "Hesap oluştur") { e.setAttribute("aria-label", "Hesap oluştur"); e.setAttribute("title", "Hesap oluştur"); }
      var y = e.querySelector(".cikis-yazi"); if (y && y.textContent !== "Hesap oluştur") y.textContent = "Hesap oluştur";
      if (id === "cikis" && !e.getAttribute("data-mrd")) { e.setAttribute("data-mrd", "1"); var t = e.lastChild; if (t && t.nodeType === 3) t.nodeValue = "Hesap oluştur"; }
    });
  }
  function domKur() {
    var d = g.document; if (!d) return;
    d.addEventListener("click", function (ev) {
      var h = ev.target && ev.target.closest ? ev.target : null; if (!h) return;
      var c = h.closest("#cikis-ust,#cikis");
      if (c) { ev.preventDefault(); ev.stopImmediatePropagation(); kayitaGit(); return; }
      var a = h.closest("a[href]"); if (!a) return;
      var hr = a.getAttribute("href") || "";
      if (/^https?:\/\//i.test(hr)) {
        var host = ""; try { host = new URL(hr).hostname; } catch (e) { host = ""; }
        ev.preventDefault();
        if (host === "cizgifikrim.net") { try { g.open(hr, "_top"); } catch (e2) { } return; }
        ev.stopImmediatePropagation(); bildir("Örnek mağaza: bağlantı demoda kapalı.");
      }
    }, true);
    var gozle = new g.MutationObserver(function () { cikisDuzelt(); });
    gozle.observe(d.documentElement, { childList: true, subtree: true });
    cikisDuzelt();
  }

  /* ---------- kurulum ---------- */
  function kur() {
    /* ağa çıkan her yol kapalı */
    g.fetch = demoFetch;
    try { if (g.XMLHttpRequest) g.XMLHttpRequest.prototype.open = function () { reddet("xhr", arguments[1]); throw new Error("Demo: XHR engellendi."); }; } catch (e) { }
    try { if (g.navigator) g.navigator.sendBeacon = function (u) { reddet("beacon", u); return false; }; } catch (e) { }
    try { g.WebSocket = function (u) { reddet("websocket", u); throw new Error("Demo: WebSocket engellendi."); }; } catch (e) { }
    try { g.EventSource = function (u) { reddet("eventsource", u); throw new Error("Demo: EventSource engellendi."); }; } catch (e) { }
    /* depolama */
    ["localStorage", "sessionStorage"].forEach(function (ad) { var s = depoSar(ad); try { Object.defineProperty(g, ad, { configurable: true, get: function () { return s; } }); } catch (e) { } });
    /* açılış sayfası ve tema (?sayfa=genel|yeni|magazalar|disa-aktar|plan|hesap|ayarlar, ?tema=koyu|acik|oto) */
    var qs = {}; try { qs = parcala(g.location.search); } catch (e) { qs = {}; }
    var tema = { koyu: "koyu", acik: "acik", oto: "oto" }[qs.tema];
    if (tema) {
      try { var s0 = {}; try { s0 = JSON.parse(g.localStorage.getItem("mr.durum.v1") || "{}") || {}; } catch (e) { s0 = {}; } s0.tema = tema; g.localStorage.setItem("mr.durum.v1", JSON.stringify(s0)); } catch (e) { }
      try { if (tema === "koyu") g.document.documentElement.setAttribute("data-theme", "dark"); else if (tema === "acik") g.document.documentElement.setAttribute("data-theme", "light"); } catch (e) { }
    }
    var hedef = SAYFALAR[qs.sayfa] || SAYFALAR[AYAR.baslangic] || "#/magazalar", h = ""; try { h = g.location.hash || ""; } catch (e) { }
    if (!h || h === "#" || h === "#/" || /^#\/(giris|kayit|sifremi-unuttum)/.test(h)) { try { g.history.replaceState(null, "", g.location.pathname + g.location.search + hedef); } catch (e) { try { g.location.hash = hedef; } catch (e2) { } } }
    if (g.document) { if (g.document.readyState === "loading") g.document.addEventListener("DOMContentLoaded", domKur); else domKur(); }
  }

  g.__MR_DEMO = { surum: 1, ayar: AYAR, api: api, veri: veri, reddedilen: REDDEDILEN, bugun: bugunIso, kur: kur, demoFetch: demoFetch, depoSar: depoSar };
  if (!g.__MR_DEMO_MANUEL) kur();
})(typeof window !== "undefined" ? window : globalThis);
