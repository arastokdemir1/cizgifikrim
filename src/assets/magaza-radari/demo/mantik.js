/* ---------- Saf mantık: DOM'a dokunmaz, node ile test edilir ---------- */
(function (g) {
"use strict";
var BUGUN = "2026-12-16";
var KVKK = "KVKK nedeniyle şahıs işletmelerinin iletişim bilgilerini yazamıyoruz ama iletişim bilgilerini içeren sayfanın linkini paylaşıyoruz.";
var PLATFORMLAR = ["Ticimax", "IdeaSoft", "WooCommerce", "Shopify"];
var KATEGORILER = ["Giyim", "Kozmetik", "Ev ve yaşam", "Gıda", "Elektronik", "Spor", "Bebek ve çocuk", "Takı ve aksesuar", "Evcil hayvan", "Kitap ve hobi"];
var SEHIRLER = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Konya", "Gaziantep", "Adana", "Eskişehir", "Trabzon", "Mersin", "Kayseri"];
var KANALLAR = { eposta: "E-posta", telefon: "Telefon", whatsapp: "WhatsApp", adres: "Adres" };
var GRUPLAR = { kurumsal: "Kurumsal", kisisel: "Şahıs", belirsiz: "Belirsiz" };
var DURUMLAR = { yeni: "Yeni", olasi: "Olası yeni", ilk: "İlk görülme" };
var ARACLAR = [["eposta", "E-posta aracı"], ["reklam", "Reklam etiketi"], ["analitik", "Analitik"], ["canlidestek", "Canlı destek"], ["whatsapp", "WhatsApp düğmesi"], ["pazaryeri", "Pazaryeri bağlantısı"]];
var PAKETLER = {
  baslangic: { ad: "Başlangıç", fiyat: 249, kural: 1, liste: 2, csv: 100, ozellik: ["Mağaza listesi ve süzgeçler", "1 alarm kuralı", "2 kayıtlı liste", "CSV'de en çok 100 satır"] },
  radar: { ad: "Radar", fiyat: 749, kural: 10, liste: 20, csv: 1000, ozellik: ["Başlangıç'taki her şey", "10 alarm kuralı", "20 kayıtlı liste", "CSV'de en çok 1.000 satır"] },
  ajans: { ad: "Ajans", fiyat: 1499, kural: 50, liste: 100, csv: 10000, ozellik: ["Radar'daki her şey", "50 alarm kuralı", "100 kayıtlı liste", "CSV'de en çok 10.000 satır"] }
};
var TEK = {
  odeme: ["Sanal POS ile kart ödemesi", "Havale / EFT", "Kapıda ödeme", "Taksit seçeneği", "Cüzdan ödemesi"],
  kargo: ["Kargo firması entegrasyonu", "Ücretsiz kargo eşiği", "Mağazadan teslim", "Kargo takip bağlantısı"],
  pazarlama: ["Analitik etiketi", "Reklam etiketi", "E-posta aboneliği", "Canlı destek", "WhatsApp düğmesi"]
};
var TEK_AD = { odeme: "Ödeme", kargo: "Kargo", pazarlama: "Pazarlama" };
var BOS_SUZGEC = { q: "", platform: "", kategori: "", sehir: "", grup: "", kanal: "", durum: "", bas: "", bit: "" };

function tohum(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function kat(s) { return String(s == null ? "" : s).toLocaleLowerCase("tr-TR").replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c").replace(/̇/g, ""); }
function gunEkle(iso, n) { var d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function gunFark(a, b) { return Math.round((new Date(a + "T00:00:00Z") - new Date(b + "T00:00:00Z")) / 86400000); }
function trTarih(iso) { var p = String(iso).split("-"); return p[2] + "." + p[1] + "." + p[0]; }

/* ~150 KURGUSAL mağaza. Gerçek ad/alan/e-posta/telefon yok; alan adları .example.
   Şahıs/belirsiz kanallarda `deger` alanı VERİDE de yoktur (yalnız tür + kaynak_url). */
function veriUret() {
  var r = tohum(20261216), n = 150, out = [];
  var ON = ["Kuzey", "Deniz", "Orman", "Güneş", "Bulut", "Çınar", "Lale", "Pınar", "Toprak", "Rüzgar", "Yıldız", "Nehir", "Gül", "Zeytin", "Badem", "Defne", "Kiraz", "Mercan", "İpek", "Kilim", "Ahşap", "Bakır", "Sedir", "Menekşe"];
  var SON = ["Atölye", "Butik", "Market", "Dünyası", "Evi", "Koleksiyon", "Pazarı", "Sepeti"];
  var YOL = ["iletisim", "hakkimizda", "sss", "mesafeli-satis"];
  function sec(a) { return a[Math.floor(r() * a.length)]; }
  for (var i = 0; i < n; i++) {
    var ad = sec(ON) + " " + sec(SON), alan = kat(ad).replace(/ /g, "-") + "-" + (i + 1) + ".example";
    var pr = r(), platform = pr < .35 ? "Ticimax" : pr < .55 ? "IdeaSoft" : pr < .8 ? "WooCommerce" : "Shopify";
    var gr = r(), grup = gr < .42 ? "kurumsal" : gr < .78 ? "kisisel" : "belirsiz";
    var dr = r(), durum = dr < .4 ? "yeni" : dr < .65 ? "olasi" : "ilk";
    var gun = Math.floor(r() * 60), ilk = gunEkle(BUGUN, -gun);
    var sehir = sec(SEHIRLER), neden = [];
    if (durum === "yeni") {
      var kayit = gunEkle(ilk, -(2 + Math.floor(r() * 25)));
      neden.push({ tur: "alan-kaydi", tarih: kayit, metin: "Alan adı kaydı bu tarihte görünüyor" });
      neden.push({ tur: "sertifika", tarih: gunEkle(kayit, Math.floor(r() * 3)), metin: "İlk güvenlik sertifikası bu tarihte" });
    } else if (durum === "olasi") {
      neden.push({ tur: "sertifika", tarih: gunEkle(ilk, -(1 + Math.floor(r() * 12))), metin: "İlk güvenlik sertifikası bu tarihte" });
      neden.push({ tur: "magaza-ici", tarih: gunEkle(ilk, -(1 + Math.floor(r() * 9))), metin: "Mağaza içindeki en eski tarih" });
    }
    neden.push({ tur: "radar", tarih: ilk, metin: "Radarda ilk görülme" });
    var m = { id: "m" + String(i + 1).padStart(3, "0"), ad: ad, alan: alan, platform: platform, kategori: sec(KATEGORILER), sehir: sehir, grup: grup, durum: durum, ilk_gorulme: ilk, neden: neden, toplanmaz: platform === "Shopify", kanallar: [], araclar: null, teknoloji: null, urun_sayisi: null };
    if (platform === "WooCommerce") m.urun_sayisi = 8 + Math.floor(r() * 390);
    if (!m.toplanmaz) {
      var gor = [], yok = [];
      ARACLAR.forEach(function (a) { (r() < .45 ? yok : gor).push(a[1]); });
      m.araclar = { gorulen: gor, gorunmeyen: yok };
      m.teknoloji = {}; Object.keys(TEK).forEach(function (k) { m.teknoloji[k] = TEK[k].filter(function () { return r() < .5; }); });
      var turler = ["eposta", "telefon", "whatsapp", "adres"].filter(function (t, k) { return k === 0 || r() < .55; });
      turler.forEach(function (t, k) {
        var kn = { tur: t, kaynak_url: "https://" + alan + "/" + YOL[(i + k) % YOL.length] };
        if (grup === "kurumsal") {
          var nn = 10 + Math.floor(r() * 89);
          kn.deger = t === "eposta" ? "bilgi@" + alan : t === "telefon" ? "+90 212 555 01 " + nn : t === "whatsapp" ? "0850 555 01 " + nn : "Örnek Mah. Deneme Sk. No:" + (1 + Math.floor(r() * 80)) + ", " + sehir;
        }
        m.kanallar.push(kn);
      });
    }
    out.push(m);
  }
  return out;
}

function suz(liste, f) {
  var q = kat((f.q || "").trim());
  return liste.filter(function (m) {
    if (q && kat(m.ad + " " + m.alan + " " + m.kategori + " " + m.sehir).indexOf(q) < 0) return false;
    if (f.platform && m.platform !== f.platform) return false;
    if (f.kategori && m.kategori !== f.kategori) return false;
    if (f.sehir && m.sehir !== f.sehir) return false;
    if (f.grup && m.grup !== f.grup) return false;
    if (f.durum && m.durum !== f.durum) return false;
    if (f.kanal && !m.kanallar.some(function (k) { return k.tur === f.kanal; })) return false;
    if (f.bas && m.ilk_gorulme < f.bas) return false;
    if (f.bit && m.ilk_gorulme > f.bit) return false;
    return true;
  });
}
function sirala(liste, anahtar) {
  var ters = /-$/.test(anahtar || ""), k = String(anahtar || "yeni").replace(/-$/, "");
  var tr = function (a, b) { return String(a).localeCompare(String(b), "tr"); };
  var kar = {
    yeni: function (a, b) { return a.ilk_gorulme < b.ilk_gorulme ? 1 : a.ilk_gorulme > b.ilk_gorulme ? -1 : tr(a.alan, b.alan); },
    eski: function (a, b) { return a.ilk_gorulme < b.ilk_gorulme ? -1 : a.ilk_gorulme > b.ilk_gorulme ? 1 : tr(a.alan, b.alan); },
    ad: function (a, b) { return tr(a.alan, b.alan); },
    kategori: function (a, b) { return tr(a.kategori, b.kategori) || tr(a.alan, b.alan); },
    platform: function (a, b) { return tr(a.platform, b.platform) || tr(a.alan, b.alan); },
    sehir: function (a, b) { return tr(a.sehir, b.sehir) || tr(a.alan, b.alan); },
    grup: function (a, b) { return tr(a.grup, b.grup) || tr(a.alan, b.alan); }
  };
  var f = kar[k] || kar.yeni, c = liste.slice().sort(f);
  return ters ? c.reverse() : c;
}
function sayfala(liste, sayfa, boyut) {
  boyut = boyut > 0 ? boyut : 25;
  var top = Math.max(1, Math.ceil(liste.length / boyut)), s = Math.min(Math.max(1, sayfa | 0 || 1), top);
  return { ogeler: liste.slice((s - 1) * boyut, s * boyut), sayfa: s, toplamSayfa: top, toplam: liste.length, ilk: liste.length ? (s - 1) * boyut + 1 : 0, son: Math.min(s * boyut, liste.length) };
}
function csvKac(v) {
  v = String(v == null ? "" : v);
  if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;
  return /[",\n\r;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
}
/* CSV: YALNIZ kurumsal mağazaların açık kanalları + kaynak linkleri. */
function csvUret(magazalar, limit) {
  var satirlar = [], haric = { kisisel: 0, belirsiz: 0, toplanmaz: 0 }, kurumsal = 0;
  magazalar.forEach(function (m) {
    if (m.toplanmaz) { haric.toplanmaz++; return; }
    if (m.grup !== "kurumsal") { haric[m.grup]++; return; }
    kurumsal++;
    m.kanallar.forEach(function (k) { if (k.deger) satirlar.push([m.alan, m.platform, KANALLAR[k.tur], k.deger, k.kaynak_url]); });
  });
  var toplam = satirlar.length, kesildi = limit && toplam > limit;
  if (kesildi) satirlar = satirlar.slice(0, limit);
  var baslik = ["alan_adi", "platform", "kanal_turu", "deger", "kaynak_url"];
  var metin = "﻿" + [baslik].concat(satirlar).map(function (s) { return s.map(csvKac).join(","); }).join("\r\n") + "\r\n";
  return { satirlar: satirlar, toplam: toplam, kesildi: !!kesildi, haric: haric, kurumsal: kurumsal, metin: metin };
}
function kuralUyar(m, k) { return suz([m], { platform: k.platform, kategori: k.kategori, sehir: k.sehir, grup: k.grup, kanal: k.kanal }).length === 1; }
function bildirimler(veri, kurallar, gun) {
  var out = [];
  kurallar.forEach(function (k) {
    if (!k.aktif) return;
    veri.forEach(function (m) { if (gunFark(BUGUN, m.ilk_gorulme) <= gun && kuralUyar(m, k)) out.push({ id: k.id + ":" + m.id, kural: k, magaza: m, tarih: m.ilk_gorulme }); });
  });
  return out.sort(function (a, b) { return a.tarih < b.tarih ? 1 : a.tarih > b.tarih ? -1 : (a.id < b.id ? -1 : 1); });
}
function kuralAdi(k) {
  var p = [k.platform, k.kategori, k.sehir, k.grup ? GRUPLAR[k.grup] : "", k.kanal ? KANALLAR[k.kanal] : ""].filter(Boolean);
  return k.ad || (p.length ? p.join(" · ") : "Tüm yeni mağazalar");
}

/* ---------- Kalıcı durum (localStorage olmadan da çalışır) ---------- */
function depoYap() {
  var bellek = {}, kalici = true;
  return {
    al: function (k, v0) { try { var s = g.localStorage.getItem(k); if (s == null) return k in bellek ? bellek[k] : v0; return JSON.parse(s); } catch (e) { kalici = false; return k in bellek ? bellek[k] : v0; } },
    yaz: function (k, v) { bellek[k] = v; try { g.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { kalici = false; } },
    sil: function (k) { delete bellek[k]; try { g.localStorage.removeItem(k); } catch (e) { kalici = false; } },
    kalici: function () { return kalici; }
  };
}
function dizi(x) { return Array.isArray(x) ? x : []; }
function str(x) { return typeof x === "string" ? x : ""; }
var VARSAYILAN_ANAHTAR = [{ id: "k-ornek-1", ad: "Claude (örnek)", onek: "ör_…a1b2", olusturma: "2026-12-10", son: "2026-12-15 14:32", durum: "etkin" }, { id: "k-ornek-2", ad: "Deneme", onek: "ör_…c3d4", olusturma: "2026-12-12", son: "", durum: "etkin" }];
var SIRALAR = ["yeni", "eski", "ad", "ad-", "kategori", "kategori-", "platform", "platform-", "sehir", "sehir-", "grup", "grup-"];
function durumTemizle(s) {
  s = s && typeof s === "object" ? s : {};
  var f = {}; Object.keys(BOS_SUZGEC).forEach(function (k) { f[k] = str((s.f || {})[k]); });
  return {
    f: f, sira: SIRALAR.indexOf(s.sira) >= 0 ? s.sira : "yeni",
    boyut: [10, 25, 50].indexOf(s.boyut) >= 0 ? s.boyut : 25,
    fav: dizi(s.fav).filter(function (x) { return typeof x === "string"; }),
    listeler: dizi(s.listeler).filter(function (l) { return l && typeof l.id === "string" && typeof l.ad === "string"; }).map(function (l) { return { id: l.id, ad: l.ad.slice(0, 60), ids: dizi(l.ids).filter(function (x) { return typeof x === "string"; }) }; }),
    kurallar: dizi(s.kurallar).filter(function (k) { return k && typeof k.id === "string"; }).map(function (k) { return { id: k.id, ad: str(k.ad).slice(0, 60), platform: str(k.platform), kategori: str(k.kategori), sehir: str(k.sehir), grup: str(k.grup), kanal: str(k.kanal), aktif: k.aktif !== false }; }),
    okundu: dizi(s.okundu).filter(function (x) { return typeof x === "string"; }),
    dar: s.dar === true,
    tema: ["oto", "acik", "koyu"].indexOf(s.tema) >= 0 ? s.tema : "oto",
    paket: PAKETLER[s.paket] ? s.paket : "baslangic",
    anahtarlar: Array.isArray(s.anahtarlar) ? s.anahtarlar.filter(function (a) { return a && typeof a.id === "string"; }).slice(0, 10).map(function (a) { return { id: a.id, ad: str(a.ad).slice(0, 40) || "Adsız anahtar", onek: str(a.onek).slice(0, 14), olusturma: str(a.olusturma).slice(0, 10), son: a.son ? str(a.son).slice(0, 16) : "", durum: a.durum === "iptal" ? "iptal" : "etkin" }; }) : VARSAYILAN_ANAHTAR.map(function (a) { return Object.assign({}, a); }),
    mcpAcik: s.mcpAcik !== false,
    hesapAd: str(s.hesapAd).slice(0, 40) || "Örnek Kullanıcı",
    bildirim: { gunluk: !s.bildirim || s.bildirim.gunluk !== false, saat: ["07:00", "08:00", "09:00", "18:00"].indexOf((s.bildirim || {}).saat) >= 0 ? s.bildirim.saat : "08:00", kapsam: (s.bildirim || {}).kapsam === "tum" ? "tum" : "alarm", haftalik: !!(s.bildirim && s.bildirim.haftalik) }
  };
}

/* ---------- Panolar için türetilen sayılar (hepsi örnek veriden hesaplanır) ---------- */
function kur(m) { return m.grup === "kurumsal" && !m.toplanmaz; }
function seri(veri, gun, pred) { var a = [], i; for (i = 0; i < gun; i++) a.push(0); veri.forEach(function (m) { var d = gunFark(BUGUN, m.ilk_gorulme); if (d >= 0 && d < gun && (!pred || pred(m))) a[gun - 1 - d]++; }); return a; }
function topla(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
function degisim(a, b) { return b > 0 ? Math.round((a - b) / b * 100) : null; }
function pencere(veri, bas, son, pred) { return veri.filter(function (m) { var d = gunFark(BUGUN, m.ilk_gorulme); return d >= bas && d <= son && (!pred || pred(m)); }); }
function kpi(veri, kurallar) {
  var bugun = pencere(veri, 0, 0).length, dun = pencere(veri, 1, 1).length, h = pencere(veri, 0, 6).length, oh = pencere(veri, 7, 13).length;
  var hk = pencere(veri, 0, 6, kur).length, ohk = pencere(veri, 7, 13, kur).length;
  var orn = h ? Math.round(hk / h * 100) : null, oorn = oh ? Math.round(ohk / oh * 100) : null;
  var aktif = kurallar.filter(function (k) { return k.aktif; });
  return { bugun: { n: bugun, d: degisim(bugun, dun), s: seri(veri, 14) }, hafta: { n: h, d: degisim(h, oh), s: seri(veri, 14) },
    sirket: { n: orn, d: orn != null && oorn != null ? orn - oorn : null, s: seri(veri, 14, kur) },
    alarm: { n: aktif.length, esles: bildirimler(veri, kurallar, 14).length, s: seri(veri, 14, function (m) { return aktif.some(function (k) { return kuralUyar(m, k); }); }) } };
}
function dagilim(veri, alan, n) {
  var c = {}; veri.forEach(function (m) { c[m[alan]] = (c[m[alan]] || 0) + 1; });
  var l = Object.keys(c).map(function (k) { return { ad: k, n: c[k] }; }).sort(function (a, b) { return b.n - a.n || String(a.ad).localeCompare(String(b.ad), "tr"); });
  return { ogeler: n ? l.slice(0, n) : l, toplam: veri.length };
}
function donemOzet(veri, gun) {
  var pen = pencere(veri, 0, gun - 1), once = 2 * gun - 1 <= 59 ? pencere(veri, gun, 2 * gun - 1).length : null;
  return { gun: gun, toplam: pen.length, onceki: once, degisim: once != null ? degisim(pen.length, once) : null, seri: seri(veri, gun), gunluk: Math.round(pen.length / gun * 10) / 10,
    kurumsal: pen.filter(function (m) { return m.grup === "kurumsal"; }).length, kisisel: pen.filter(function (m) { return m.grup === "kisisel"; }).length, belirsiz: pen.filter(function (m) { return m.grup === "belirsiz"; }).length,
    platform: dagilim(pen, "platform"), kategori: dagilim(pen, "kategori", 6), sehir: dagilim(pen, "sehir", 6) };
}
function teknolojiOran(veri, platform) {
  var taban = veri.filter(function (m) { return !m.toplanmaz && m.teknoloji && (!platform || m.platform === platform); }), out = {};
  Object.keys(TEK).forEach(function (k) { out[k] = TEK[k].map(function (ad) { var n = taban.filter(function (m) { return m.teknoloji[k].indexOf(ad) >= 0; }).length; return { ad: ad, n: n, oran: taban.length ? Math.round(n / taban.length * 100) : 0 }; }).sort(function (a, b) { return b.oran - a.oran; }); });
  return { taban: taban.length, gruplar: out };
}

g.MR = { TEK: TEK, TEK_AD: TEK_AD, kur: kur, seri: seri, topla: topla, degisim: degisim, pencere: pencere, kpi: kpi, dagilim: dagilim, donemOzet: donemOzet, teknolojiOran: teknolojiOran, BUGUN: BUGUN, KVKK: KVKK, PLATFORMLAR: PLATFORMLAR, KATEGORILER: KATEGORILER, SEHIRLER: SEHIRLER, KANALLAR: KANALLAR, GRUPLAR: GRUPLAR, DURUMLAR: DURUMLAR, PAKETLER: PAKETLER, BOS_SUZGEC: BOS_SUZGEC,
  veriUret: veriUret, suz: suz, sirala: sirala, sayfala: sayfala, csvUret: csvUret, bildirimler: bildirimler, kuralAdi: kuralAdi, kuralUyar: kuralUyar, depoYap: depoYap, durumTemizle: durumTemizle, kat: kat, trTarih: trTarih, gunFark: gunFark };
})(typeof window !== "undefined" ? window : globalThis);
