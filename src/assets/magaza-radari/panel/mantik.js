/* ---------- Saf mantık: DOM'a dokunmaz, node ile test edilir ---------- */
(function (g) {
"use strict";
var KVKK = "Mağazanın kendi sitesinde herkese açık yayımladığı iletişim bilgileri gösterilir. Yanında kişi adı ya da unvanı yazılı olan bilgiler gösterilmez; bunlar için iletişim sayfasının bağlantısı verilir.";
var GIZLI_KISI = "Yanında kişi adı/unvanı yazılı olduğu için gösterilmez; iletişim sayfasında.";
function sayiMi(x) { return typeof x === "number" && isFinite(x) && x >= 0; }
function limitMetni(l) { return l == null ? "Sınırsız" : Number(l).toLocaleString("tr-TR"); }
function indirmeOzet(ben, durumCsv) {
  var k = ben && ben.indirme && typeof ben.indirme === "object" ? ben.indirme : (durumCsv && typeof durumCsv === "object" ? durumCsv : null);
  if (!k || !sayiMi(k.kullanilan)) return null;
  var lim = sayiMi(k.limit) && k.limit > 0 ? k.limit : null, oran = lim ? k.kullanilan / lim : 0;
  return { kullanilan: k.kullanilan, limit: lim, sinirsiz: lim === null, oran: oran, kalan: lim ? Math.max(0, lim - k.kullanilan) : null,
    durum: lim === null ? "" : oran >= 1 ? "doldu" : oran >= 0.8 ? "yaklasti" : "", ayBitis: typeof k.ay_bitis === "string" ? k.ay_bitis : "" };
}
function indirmeMetni(o) { return o.sinirsiz ? "Bu ay " + o.kullanilan.toLocaleString("tr-TR") + " · Sınırsız" : "Bu ay " + o.kullanilan.toLocaleString("tr-TR") + " / " + limitMetni(o.limit); }
function gizliNot() { return GIZLI_KISI; }
function kurumsalDegerler(m) {
  var l = (m && Array.isArray(m.kurumsal_kanallar) ? m.kurumsal_kanallar : []).filter(function (k) { return k && typeof k.deger === "string" && k.deger && k.tur !== "adres"; });
  if (!l.length && m && Array.isArray(m.on_izleme)) l = m.on_izleme.filter(function (k) { return k && typeof k.deger === "string" && k.deger && k.tur !== "adres"; });
  return l;
}
function iletisimEtiketi(m) {
  var l = kurumsalDegerler(m);
  if (!l.length) return "";
  return l.some(function (k) { return k.tur === "eposta"; }) ? "E-posta" : l.some(function (k) { return k.tur === "telefon"; }) ? "Telefon" : "İletişim";
}
function gizliAltTur(m, tur) {
  var l = m && Array.isArray(m.gizli_kanallar) ? m.gizli_kanallar : [];
  for (var i = 0; i < l.length; i++) if (l[i] && l[i].tur === tur) { var a = typeof l[i].alt === "string" ? l[i].alt : l[i].alt_tur; if (typeof a === "string") return a; }
  return "";
}
var KANALLAR = { eposta: "E-posta", telefon: "Telefon", whatsapp: "WhatsApp" };
var GRUPLAR = { kurumsal: "İletişim bilgisi var", diger: "Yalnız iletişim sayfası" };
var PAKETLER = {
  baslangic: { ad: "Başlangıç", fiyat: 249, csv: 2000, kullanici: 1, ozellik: ["Ayda en fazla 2.000 mağaza indirme", "Yeni mağazalar panelinizde", "CSV (Excel'de açılır)", "1 kullanıcı", "E-posta desteği", "İstediğiniz ay iptal"] },
  radar: { ad: "Radar", fiyat: 399, liste: 749, csv: 10000, kullanici: 1, ozellik: ["Ayda en fazla 10.000 mağaza indirme", "Yeni mağazalar panelinizde", "CSV (Excel'de açılır)", "1 kullanıcı", "E-posta desteği", "İstediğiniz ay iptal"] },
  ajans: { ad: "Ajans", fiyat: 1499, csv: null, kullanici: 3, ozellik: ["Sınırsız mağaza indirme", "Yeni mağazalar panelinizde", "CSV (Excel'de açılır)", "3 kullanıcı", "Öncelikli destek", "İstediğiniz ay iptal"] }
};
function kat(s) { return String(s == null ? "" : s).toLocaleLowerCase("tr-TR").replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c").replace(/̇/g, ""); }
function gunFark(a, b) { return Math.round((new Date(a + "T00:00:00Z") - new Date(b + "T00:00:00Z")) / 86400000); }
function trTarih(iso) { var p = String(iso).split("-"); return p.length === 3 ? p[2] + "." + p[1] + "." + p[0] : String(iso); }
function topla(a) { var s = 0; a.forEach(function (x) { s += x; }); return s; }
function degisim(a, b) { return b > 0 ? Math.round((a - b) / b * 100) : null; }
function degisimHaftalik(a, b) { if (b == null || a == null) return null; return b < 10 && a > b ? "yeni" : degisim(a, b); }
function depoYap() {
  var bellek = {}, kalici = true;
  return {
    al: function (k, v0) { try { var s = g.localStorage.getItem(k); if (s == null) return k in bellek ? bellek[k] : v0; return JSON.parse(s); } catch (e) { kalici = false; return k in bellek ? bellek[k] : v0; } },
    yaz: function (k, v) { bellek[k] = v; try { g.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { kalici = false; } },
    sil: function (k) { delete bellek[k]; try { g.localStorage.removeItem(k); } catch (e) { kalici = false; } },
    kalici: function () { return kalici; }
  };
}
function str(x) { return typeof x === "string" ? x : ""; }
function durumTemizle(s) {
  s = s && typeof s === "object" ? s : {};
  return { dar: s.dar === true, tema: ["oto", "acik", "koyu"].indexOf(s.tema) >= 0 ? s.tema : "oto", hesapAd: str(s.hesapAd).slice(0, 40) || "Hesabım", boyut: [10, 25, 50].indexOf(s.boyut) >= 0 ? s.boyut : 25 };
}

/* ---------- Üyelik: istemci katmanı (hesap sunucusu API sözleşmesi v2; aynı kökenden çalışır) ----------
   Uçlar: POST /api/kayit · POST /api/giris · /api/sifre-* · GET /api/ben · POST /api/odeme-baglantisi · POST /api/cikis
          POST /api/abonelik/iptal · POST /api/abonelik/yeniden-baslat · GET /api/planlar · GET /api/yasal
          GET /api/yonetici/bekleyenler · POST /api/yonetici/odeme-isaretle · GET /api/yonetici/denetim
   Durumlar: odeme_bekliyor | aktif | iptal_edildi | ek_sure | kapali. erisim: aktif, iptal_edildi, ek_sure.
   Ödeme Shopier'de: otomatik kart çekimi yok, her ay ödeme bağlantısıyla yenilenir. Ek uçlar: POST /api/yonetici/siparis-eslestir. Hata biçimi: { durum (HTTP), hata, mesaj }. */
var UYE_DURUM = { odeme_bekliyor: "Ödeme bekliyor", aktif: "Aktif", iptal_edildi: "İptal edildi", ek_sure: "Ek süre", kapali: "Pasif" };
var ESLESME_NEDEN = { uye_yok: "Bu e-postayla üye yok", urun_bilinmiyor: "Ürün tanınmadı", tutar_uyusmuyor: "Tutar plana uymuyor", plan_farkli: "Plan farklı", coklu_urun: "Birden fazla ürün", para_birimi: "Para birimi farklı", otomatik_kapali: "Otomatik eşleştirme kapalı", eposta_yok: "Sipariş e-postası yok", kupon_yetkisiz: "Kupon yetkisiz", kupon_uyusmuyor: "Kupon uyuşmuyor" };
function epostaMaske(e) { var t = String(e || ""), i = t.indexOf("@"); if (i < 1) return t ? "***" : ""; var d = t.slice(i + 1), j = d.lastIndexOf("."); return t.charAt(0) + "***@" + (j > 0 ? d.charAt(0) + "***" + d.slice(j) : "***"); }
function linkGuvenli(u) { return typeof u === "string" && /^https:\/\/[^\s]+$/.test(u) ? u : ""; }
var UYE_GUN = 30;
function gunEkle(iso, n) { var d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function apiHata(durum, hata, mesaj, ekstra) { var e = { durum: durum, hata: hata, mesaj: mesaj }; if (ekstra) Object.keys(ekstra).forEach(function (k) { e[k] = ekstra[k]; }); return e; }
function epostaGecerli(e) { return typeof e === "string" && e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e); }
/* Fiyat kaynağı API (/api/planlar tutar); API gelmezse paket tablosundaki değer. liste: üstü çizili eski fiyat, yalnız gerçek tutardan büyükse gösterilir. */
function planFiyati(plan, apiTutar) {
  var p = PAKETLER[plan]; if (!p) return null;
  var t = Number.isFinite(Number(apiTutar)) && Number(apiTutar) > 0 ? Number(apiTutar) : p.fiyat;
  return { tutar: t, liste: p.liste && p.liste > t ? p.liste : null };
}
function uyeOzet(b) {
  var d = b.durum, o = { durum: d, erisim: b.erisim === true || d === "aktif" || d === "iptal_edildi" || d === "ek_sure", kalan: b.kalan_gun != null ? b.kalan_gun : null, yenileme: b.yenileme_yaklasiyor === true,
    iptal: d === "iptal_edildi", otomatik: false, bitis: b.erisim_bitis || b.bitis || b.ek_sure_bitis || null, etiket: (d === "odeme_bekliyor" && !b.plan && !b.bekleyen_odeme) ? "Plan seçilmedi" : (UYE_DURUM[d] || "") };
  if (o.yenileme && d === "aktif") o.etiket = "Yenileme yaklaşıyor";
  return o;
}
function qs(o) { var a = []; Object.keys(o || {}).forEach(function (k) { var v = o[k]; if (v === "" || v == null) return; a.push(encodeURIComponent(k) + "=" + encodeURIComponent(v)); }); return a.length ? "?" + a.join("&") : ""; }
function apiGercek(f) {
  var sonBaslik = null;
  function cagir(yontem, yol, govde) {
    var o = { method: yontem, credentials: "same-origin", headers: {} };
    if (govde !== undefined) { o.headers["Content-Type"] = "application/json"; o.body = JSON.stringify(govde); }
    return f(yol, o).then(function (r) {
      if (r.status === 204) return null;
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
        if (r.status >= 200 && r.status < 300) return j;
        throw apiHata(r.status, (j && j.hata) || "hata", (j && j.mesaj) || "İstek tamamlanamadı.", j && j.tekrar_sn != null ? { tekrar_sn: j.tekrar_sn } : undefined);
      });
    }, function () { throw apiHata(0, "ag", "Sunucuya ulaşılamadı. Bağlantınızı kontrol edin."); });
  }
  return {
    kayit: function (eposta, sifre, kvkk, kosul, hatirla, kaynak) { var gv = { eposta: String(eposta || "").trim(), sifre: sifre, kvkk_onay: kvkk === true, kosul_onay: kosul === true, hatirla: hatirla !== false }; if (typeof kaynak === "string" && /^[a-z0-9-]{1,40}$/.test(kaynak)) gv.kaynak = kaynak; return cagir("POST", "/api/kayit", gv); },
    giris: function (eposta, sifre, hatirla) { return cagir("POST", "/api/giris", { eposta: String(eposta || "").trim(), sifre: sifre, hatirla: hatirla !== false }); },
    sifreIste: function (eposta) { return cagir("POST", "/api/sifre-sifirla-iste", { eposta: String(eposta || "").trim() }); },
    sifreOnayla: function (token, yeni, hatirla) { return cagir("POST", "/api/sifre-sifirla-onayla", { token: String(token || ""), yeni_sifre: yeni, hatirla: hatirla !== false }); },
    sifreDegistir: function (mevcut, yeni) { return cagir("POST", "/api/sifre-degistir", { mevcut_sifre: mevcut, yeni_sifre: yeni }); },
    sifreKontrol: function (sifre, eposta) { var o = { sifre: sifre }; if (eposta) o.eposta = String(eposta).trim(); return cagir("POST", "/api/sifre-kontrol", o); },
    hesapSil: function (sifre, onay) { return cagir("POST", "/api/hesap/sil", { sifre: sifre, onay: onay }); },
    sifreBelirle: function (token, sifre, kvkk, kosul, hatirla) { return cagir("POST", "/api/sifre-belirle", { token: String(token || ""), sifre: sifre, kvkk_onay: kvkk === true, kosul_onay: kosul === true, hatirla: hatirla !== false }); },
    ben: function () { return cagir("GET", "/api/ben"); },
    planlar: function () { return cagir("GET", "/api/planlar"); },
    yasal: function () { return cagir("GET", "/api/yasal"); },
    odemeBaglantisi: function (plan) { return cagir("POST", "/api/odeme-baglantisi", { plan: plan }); },
    yoneticiSiparisEslestir: function (odemeId, eposta, plan, onayKupon) { var g2 = { odeme_id: odemeId, eposta: eposta, plan: plan }; if (onayKupon === true) g2.onay_kupon = true; return cagir("POST", "/api/yonetici/siparis-eslestir", g2); },
    abonelikIptal: function () { return cagir("POST", "/api/abonelik/iptal", {}); },
    abonelikYenidenBaslat: function () { return cagir("POST", "/api/abonelik/yeniden-baslat", {}); },
    cikis: function () { return cagir("POST", "/api/cikis", {}); },
    erkenKontenjan: function () { return cagir("GET", "/api/erken-kontenjan"); },
    panelDurum: function () { return cagir("GET", "/api/panel/durum"); },
    panelGenel: function () { return cagir("GET", "/api/panel/genel-bakis"); },
    panelYeni: function (q) { return cagir("GET", "/api/panel/yeni-magazalar" + qs(q)); },
    panelMagazalar: function (q) { return cagir("GET", "/api/panel/magazalar" + qs(q)); },
    panelTercih: function (mn) { return cagir("POST", "/api/panel/tercih", { mn_goster: mn === true }); },
    panelFiltre: function () { return cagir("GET", "/api/panel/filtre-secenekleri"); },
    csvBilgi: function (q) { return cagir("GET", "/api/panel/csv-bilgi" + qs(q)); },
    csvBaslik: function () { return sonBaslik; },
    csvIndir: function (govde) {
      return f("/api/panel/csv", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(govde || {}) }).then(function (r) {
        return r.text().then(function (t) {
          if (r.status >= 200 && r.status < 300) {
            var hb = function (a) { try { var v = r.headers && r.headers.get ? r.headers.get(a) : null; return v == null ? "" : String(v); } catch (e) { return ""; } }, n = function (v) { return /^\d+$/.test(v) ? Number(v) : null; };
            sonBaslik = { indirilen: n(hb("X-Indirilen")), kalan: n(hb("X-Hak-Kalan")), doldu: hb("X-Hak-Doldu") === "1" || hb("X-Hak-Kismi") === "1" };
            return t;
          }
          var j = null; try { j = JSON.parse(t); } catch (e) { j = null; }
          throw apiHata(r.status, (j && j.hata) || "hata", (j && j.mesaj) || "İstek tamamlanamadı.", j && (j.hata === "csv_limit" || j.hata === "hak_doldu") ? { kalan: j.kalan, limit: j.limit, istenen: j.istenen } : undefined);
        });
      }, function () { throw apiHata(0, "ag", "Sunucuya ulaşılamadı. Bağlantınızı kontrol edin."); });
    },
    panelAyar: function () { return cagir("GET", "/api/sabah-eposta"); },
    panelAyarKaydet: function (g2) { return cagir("POST", "/api/sabah-eposta", g2); },
    yoneticiHuni: function (gun) { return cagir("GET", "/api/yonetici/huni" + qs({ gun: gun })); },
    yoneticiKaynaklar: function (gun) { return cagir("GET", "/api/yonetici/kaynaklar" + qs({ gun: gun })); },
    yoneticiBekleyenler: function () { return cagir("GET", "/api/yonetici/bekleyenler"); },
    yoneticiOdemeIsaretle: function (referans, odemeId) { var g2 = { referans: referans }; if (odemeId) g2.odeme_id = odemeId; return cagir("POST", "/api/yonetici/odeme-isaretle", g2); },
    geriBildirimGetir: function (once, limit) { return cagir("GET", "/api/panel/geri-bildirim" + qs({ once: once, limit: limit })); },
    geriBildirimGonder: function (metin, konu, istemciId) { var g2 = { metin: metin }; if (konu) g2.konu = konu; if (istemciId) g2.istemci_id = istemciId; return cagir("POST", "/api/panel/geri-bildirim", g2); },
    geriBildirimOkundu: function () { return cagir("POST", "/api/panel/geri-bildirim/okundu", {}); },
    yoneticiGBListe: function (durum, sayfa, limit) { return cagir("GET", "/api/yonetici/geri-bildirim" + qs({ durum: durum, sayfa: sayfa, limit: limit })); },
    yoneticiGBDetay: function (id, once, limit) { return cagir("GET", "/api/yonetici/geri-bildirim/" + encodeURIComponent(id) + qs({ once: once, limit: limit })); },
    yoneticiGBOkundu: function (id) { return cagir("POST", "/api/yonetici/geri-bildirim/" + encodeURIComponent(id) + "/okundu", {}); },
    yoneticiGBCevap: function (id, metin, istemciId) { var g2 = { metin: metin }; if (istemciId) g2.istemci_id = istemciId; return cagir("POST", "/api/yonetici/geri-bildirim/" + encodeURIComponent(id) + "/cevap", g2); },
    yoneticiGBDurum: function (id, durum) { return cagir("POST", "/api/yonetici/geri-bildirim/" + encodeURIComponent(id) + "/durum", { durum: durum }); },
    yoneticiDenetim: function () { return cagir("GET", "/api/yonetici/denetim").then(function (r) { return ((r && r.kayitlar) || []).map(function (k) { return { zaman: String(k.zaman || ""), yonetici: String(k.kim || ""), islem: String(k.islem || ""), referans: String(k.hedef || ""), eposta: String(k.kim || "") }; }); }); }
  };
}

g.MR = { ESLESME_NEDEN: ESLESME_NEDEN, epostaMaske: epostaMaske, linkGuvenli: linkGuvenli, apiGercek: apiGercek, planFiyati: planFiyati, uyeOzet: uyeOzet, UYE_DURUM: UYE_DURUM, UYE_GUN: UYE_GUN, gunEkle: gunEkle, epostaGecerli: epostaGecerli, topla: topla, degisim: degisim, degisimHaftalik: degisimHaftalik, KVKK: KVKK, limitMetni: limitMetni, indirmeOzet: indirmeOzet, indirmeMetni: indirmeMetni, GIZLI_KISI: GIZLI_KISI, gizliNot: gizliNot, kurumsalDegerler: kurumsalDegerler, iletisimEtiketi: iletisimEtiketi, gizliAltTur: gizliAltTur, KANALLAR: KANALLAR, GRUPLAR: GRUPLAR, PAKETLER: PAKETLER, depoYap: depoYap, durumTemizle: durumTemizle, kat: kat, trTarih: trTarih, gunFark: gunFark };
})(typeof window !== "undefined" ? window : globalThis);
