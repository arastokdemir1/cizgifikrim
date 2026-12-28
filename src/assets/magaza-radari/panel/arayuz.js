/* ---------- Arayüz: SaaS kabuğu ---------- */
(function (g) {
"use strict";
var MR = g.MR, doc = g.document;
var DEPO = MR.depoYap(), ANAHTAR = "mr.durum.v1";
var PLAN_ANAHTARLAR = Object.keys(MR.PAKETLER);
var S = MR.durumTemizle(DEPO.al(ANAHTAR, null));
var T = { ben: null, benYuk: "yukleniyor", giris: null, odemeYuk: "", yon: null, yasal: null, sf: null, sd: null, rota: ["", ""], cekmece: "", cekM: null, palet: false, paletQ: "", paletI: 0, kul: false, menu: false };
var APP, YAN, UST, ANA, CEK, PAL, TOAST, PALLISTE, PALOGE = [];
function kaydet() { DEPO.yaz(ANAHTAR, S); }
function uid(p) { return p + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36); }

/* ---- DOM yardımcıları: innerHTML yok, her metin textContent ---- */
function koy(el) { el.replaceChildren(); return ekle(el, Array.prototype.slice.call(arguments, 1)); }
function ekle(e, k) { for (var i = 0; i < k.length; i++) { var c = k[i]; if (c == null || c === false) continue; if (Array.isArray(c)) ekle(e, c); else e.appendChild(typeof c === "object" ? c : doc.createTextNode(String(c))); } return e; }
function h(tag, a) {
  var e = doc.createElement(tag), k = Array.prototype.slice.call(arguments, 2);
  if (a) for (var n in a) { var v = a[n]; if (v == null || v === false) continue;
    if (n === "class") e.className = v; else if (n.slice(0, 2) === "on") e.addEventListener(n.slice(2), v);
    else if (n === "value" || n === "checked") e[n] = v; else e.setAttribute(n, v === true ? "" : String(v)); }
  return ekle(e, k);
}
var NS = "http://www.w3.org/2000/svg";
function sv(tag, a) { var e = doc.createElementNS(NS, tag), k = Array.prototype.slice.call(arguments, 2); if (a) for (var n in a) if (a[n] != null) e.setAttribute(n, String(a[n])); return ekle(e, k); }
var IKON = { cikis: "M9 4H5v16h4M16 8l4 4-4 4M20 12H9", panel: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z", radar: "M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l6-6", tablo: "M4 5h16v14H4zM4 10h16M10 10v9", grafik: "M4 19V5M4 19h16M8 15l3-4 3 3 5-7", arac: "M14 6l4 4-8 8H6v-4zM13 7l4 4", liste: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01", zil: "M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 19a2 2 0 0 0 4 0", indir: "M12 4v11M7 11l5 5 5-5M5 20h14", ayar: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 8.5 4 8l-1 3 2 1v1l-2 1 1 3 2-.5 1.5 1.5-.5 2 3 1 1-2h2l1 2 3-1-.5-2L18 16l2 .5 1-3-2-1z", kisi: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 20c1-4 4-6 8-6s7 2 8 6", ara: "M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14M20 20l-4-4", ay: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5", menu: "M4 7h16M4 12h16M4 17h16", kapat: "M6 6l12 12M18 6L6 18", yildiz: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z", arti: "M12 5v14M5 12h14", sil: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13", tik: "M5 12.5l4.5 4.5L19 7", geri: "M15 5l-7 7 7 7", sol: "M14 6l-6 6 6 6M19 6l-6 6 6 6", sag: "M10 6l6 6-6 6M5 6l6 6-6 6", suz: "M4 6h16M7 12h10M10 18h4", ok: "M9 5l7 7-7 7", yukari: "M6 15l6-6 6 6", asagi: "M6 9l6 6 6-6", mcp: "M8 3v5M16 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3", eposta: "M4 6h16v12H4zM4 7l8 6 8-6", telefon: "M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2", sohbet: "M4 5h16v11H9l-5 4z", bilgi: "M12 11v5M12 8v.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18", kopya: "M9 9h11v11H9zM5 15V4h11", komut: "M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z" };
function ikon(ad, cls) { var s = sv("svg", { viewBox: "0 0 24 24", "class": "ic" + (cls ? " " + cls : ""), "aria-hidden": "true" }); s.appendChild(sv("path", { d: IKON[ad] || IKON.tik })); return s; }
function secici(id, etiket, secenekler, deger, degis, bos) {
  var s = h("select", { id: id, onchange: function (e) { degis(e.target.value); } });
  if (bos) s.appendChild(h("option", { value: "" }, bos));
  secenekler.forEach(function (o) { var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; s.appendChild(h("option", { value: v }, t)); });
  s.value = deger; return h("label", { "class": "alan", "for": id }, etiket, s);
}
function bildir(m) { T.mesaj = m; if (TOAST) { TOAST.textContent = m; g.setTimeout(function () { if (T.mesaj === m) { T.mesaj = ""; TOAST.textContent = ""; } }, 3200); } }
function adGoster() { return T.ben && (!S.hesapAd || S.hesapAd === "Hesabım") ? String(T.ben.eposta).split("@")[0] : S.hesapAd; }
function bas() { var a = adGoster(); return a ? a.charAt(0).toLocaleUpperCase("tr-TR") : "M"; }
function paket() { return MR.PAKETLER[T.ben && T.ben.plan ? T.ben.plan : "radar"] || MR.PAKETLER.radar; }
function git(r) { g.location.hash = "#/" + r; }
function icinde(el, cls) { while (el) { var c = el.className && el.className.baseVal != null ? el.className.baseVal : el.className; if (c && typeof c === "string" && (" " + c + " ").indexOf(" " + cls + " ") >= 0) return true; el = el.parentNode; } return false; }
function etiketTr(iso) { var p = iso.split("-"); return p[2] + "." + p[1]; }

/* ---- tema ---- */
var TEMA_AD = { oto: "Otomatik", acik: "Açık", koyu: "Koyu" };
function temaUygula() { var r = doc.documentElement; if (S.tema === "acik") r.setAttribute("data-theme", "light"); else if (S.tema === "koyu") r.setAttribute("data-theme", "dark"); else r.removeAttribute("data-theme"); }
function temaDegis() { S.tema = S.tema === "oto" ? "acik" : S.tema === "acik" ? "koyu" : "oto"; kaydet(); temaUygula(); ustCiz(); if (T.rota[0] === "ayarlar") ciz(); }
function darDegis() { S.dar = !S.dar; kaydet(); kabukDurum(); yanCiz(); }

/* ---- ortak bileşenler ---- */
function bosKutu(b, m, e) { return h("div", { "class": "kart bos", role: "status" }, h("h2", null, b), h("p", null, m), e || null); }
function iskeletGenel() {
  function kt(c) { return h("div", { "class": "iskelet-kart " + (c || "") }); }
  return h("div", { role: "status", "aria-label": "Yükleniyor", "class": "iskelet-sayfa" }, h("div", { "class": "kpi-izgara kpi6" }, [1, 2, 3, 4, 5, 6].map(function () { return kt("kisa"); })), h("div", { "class": "izgara2" }, kt("uzun"), kt("uzun")), kt("uzun"));
}
function iskeletler(n) { var a = []; for (var i = 0; i < n; i++) a.push(h("div", { "class": "iskelet" })); return h("div", { role: "status", "aria-label": "Yükleniyor" }, a); }
function baslik(b, a, sag) { return h("div", { "class": "sayfa-baslik" }, h("div", null, h("h1", null, b), a ? h("p", null, a) : null), sag || null); }
function kartBas(b, sag) { return h("h2", null, h("span", null, b), sag || null); }
function kvkkBant() { return h("div", { "class": "bant bilgi kvkk" }, MR.KVKK); }
function kvkkAcilir() { return h("details", { "class": "bilgi-ac kvkk", id: "kvkk-bilgi" }, h("summary", { "aria-label": "Kişisel veri notu" }, ikon("bilgi"), h("span", null, "Veri notu")), h("div", { "class": "bilgi-ic" }, MR.KVKK)); }
function degisimEl(d, birim) {
  if (d == null) return h("span", { "class": "degisim sabit" });
  if (d === "yeni") return h("span", { "class": "degisim art" }, "yeni");
  var yon = d > 0 ? "art" : d < 0 ? "azal" : "sabit";
  return h("span", { "class": "degisim " + yon }, (d > 0 ? "↑ +" : d < 0 ? "↓ " : "→ ") + d + (birim || "%"));
}
/* air-26g: etkileşimli grafikler (saf SVG/JS; ipucu yalnız görsel, aria-hidden) */
var AY_KISA = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"], AY_UZUN = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
var IPUCU = null, IPUCU_AKTIF = null, IPUCU_DINLE = false, SPARK_GUN = [];
function gunMetin(iso, uzun) { var p = String(iso).split("-"); return parseInt(p[2], 10) + " " + (uzun ? AY_UZUN : AY_KISA)[parseInt(p[1], 10) - 1]; }
function sinifAyar(el, c, ac) { var a = (" " + (el.className && el.className.baseVal != null ? el.className.baseVal : el.className || "") + " ").replace(" " + c + " ", " ").trim(); var y = ac ? (a ? a + " " : "") + c : a; if (el.className && el.className.baseVal != null) el.setAttribute("class", y); else el.className = y; }
function ipucuEl() { if (IPUCU && IPUCU.parentNode) return IPUCU; IPUCU = h("div", { "class": "ipucu", "aria-hidden": "true" }, h("span", { "class": "ipucu-m" }), h("i", { "class": "ipucu-ok" })); doc.body.appendChild(IPUCU); return IPUCU; }
function ipucuGoster(metin, hedef) {
  try { var e = ipucuEl(); e.firstChild.textContent = metin; sinifAyar(e, "alta", false); sinifAyar(e, "acik", true);
    var r = hedef.getBoundingClientRect(), t = e.getBoundingClientRect(), vw = (doc.documentElement && doc.documentElement.clientWidth) || g.innerWidth || 0, M = 8;
    var cx = r.left + r.width / 2, x = Math.max(M, Math.min(cx - t.width / 2, vw - M - t.width)), y = r.top - t.height - 8, alta = false;
    if (y < M) { y = r.bottom + 8; alta = true; }
    e.style.left = Math.round(x) + "px"; e.style.top = Math.round(y) + "px"; e.lastChild.style.left = Math.round(Math.max(10, Math.min(cx - x, t.width - 10))) + "px"; sinifAyar(e, "alta", alta);
  } catch (x) { /* ölçüm yoksa ipucu yalnız metin olarak kalır */ }
}
function ipucuGizle() { if (IPUCU) sinifAyar(IPUCU, "acik", false); if (IPUCU_AKTIF) { var f = IPUCU_AKTIF; IPUCU_AKTIF = null; f(); } }
function ipucuDisDokunus() {
  if (IPUCU_DINLE) return; IPUCU_DINLE = true;
  doc.addEventListener("pointerdown", function (e) { if (IPUCU_AKTIF && !icinde(e.target, "grafik-alan")) ipucuGizle(); });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && IPUCU_AKTIF) ipucuGizle(); });
}
function ipucuEtkin(temizle) { if (IPUCU_AKTIF && IPUCU_AKTIF !== temizle) { var f = IPUCU_AKTIF; IPUCU_AKTIF = temizle; f(); } else IPUCU_AKTIF = temizle; ipucuDisDokunus(); }
function listeSuz(k, f, tur) { var L = listeK(k); Object.keys(L.f).forEach(function (a) { L.f[a] = ""; }); Object.keys(f).forEach(function (a) { L.f[a] = f[a]; }); if (tur) L.tur = tur; L.sayfa = 1; L.yuk = ""; L.veri = null; L.hata = ""; L.gelAcik = undefined; }
function oklaGez(liste, i, tus) { var n = liste.length, j = tus === "ArrowRight" || tus === "ArrowDown" ? Math.min(n - 1, i + 1) : tus === "ArrowLeft" || tus === "ArrowUp" ? Math.max(0, i - 1) : tus === "Home" ? 0 : tus === "End" ? n - 1 : -1; if (j < 0) return false; liste.forEach(function (el, x) { el.setAttribute("tabindex", x === j ? "0" : "-1"); }); liste[j].focus(); return true; }
function spark(v) {
  var w = 96, hh = 30, mx = Math.max(1, Math.max.apply(null, v)), n = v.length, p = v.map(function (x, i) { return [Math.round(i * (w - 4) / (n - 1) + 2), Math.round(hh - 3 - (hh - 6) * x / mx)]; });
  var d = p.map(function (q, i) { return (i ? "L" : "M") + q[0] + " " + q[1]; }).join(""), gun = SPARK_GUN.length >= n ? SPARK_GUN.slice(SPARK_GUN.length - n) : null;
  var isaret = sv("circle", { "class": "isaret", r: 3, cx: 0, cy: 0 });
  var s = sv("svg", { viewBox: "0 0 " + w + " " + hh, "class": "spark grafik-alan", "aria-hidden": "true" }, sv("path", { "class": "alan", d: d + "L" + (w - 2) + " " + hh + "L2 " + hh + "Z" }), sv("path", { d: d }), isaret);
  if (!gun) return s;
  function sec(e) { var r = s.getBoundingClientRect(); if (!r.width) return; var x = (e.clientX - r.left) / r.width * w, b = 0; p.forEach(function (q, i) { if (Math.abs(q[0] - x) < Math.abs(p[b][0] - x)) b = i; });
    ipucuEtkin(function () { sinifAyar(isaret, "acik", false); }); isaret.setAttribute("cx", p[b][0]); isaret.setAttribute("cy", p[b][1]); sinifAyar(isaret, "acik", true); ipucuGoster(gunMetin(gun[b]) + " · " + v[b], isaret); }
  s.addEventListener("pointermove", sec); s.addEventListener("pointerdown", sec); s.addEventListener("pointerleave", function (e) { if (e.pointerType !== "touch") ipucuGizle(); });
  return s;
}
function kpiKart(et, sayi, d, birim, s, not) {
  return h("div", { "class": "kart kpi", "data-kpi": et }, h("span", { "class": "etiket" }, et), h("span", { "class": "sayi mono", "data-n": sayi == null ? null : String(sayi).replace(/\./g, "") }, sayi == null ? "—" : String(sayi)),
    h("div", { "class": "alt" }, not ? h("span", { "class": "degisim sabit" }, not) : degisimEl(d, birim), spark(s)));
}
function barGrafik(seri, etik, ad, gunler) {
  var W = 600, H = 190, L = 30, B = 24, U = 10, n = seri.length, mx = Math.max(1, Math.max.apply(null, seri)), bw = (W - L) / n, toplam = MR.topla(seri);
  var s = sv("svg", { viewBox: "0 0 " + W + " " + H, "class": "grafik grafik-alan", role: "group", "aria-label": ad + ": toplam " + toplam + " mağaza, en yüksek günlük " + mx });
  [0, .5, 1].forEach(function (f) { var y = Math.round(H - B - (H - B - U) * f); s.appendChild(sv("line", { "class": "cizgi", x1: L, x2: W, y1: y, y2: y })); s.appendChild(sv("text", { x: 0, y: y + 4 }, String(Math.round(mx * f)))); });
  var sut = [], bars = [], aktif = -1, onceki = -1, sonTur = "";
  function vurgu(i, ac) { sinifAyar(s, "vurgu", ac); sut.forEach(function (c, x) { sinifAyar(c, "etkin", ac && x === i); }); }
  function goster(i) { ipucuEtkin(function () { aktif = -1; vurgu(-1, false); }); aktif = i; vurgu(i, true); ipucuGoster(gunler ? gunMetin(gunler[i]) + " · " + seri[i] + " mağaza" : etik[i] + " · " + seri[i] + " mağaza", bars[i]); }
  function ac(i) { if (gunler && seri[i] > 0) { listeSuz("yeni", { bas: gunler[i], bit: gunler[i] }, "yeni"); git("yeni"); } }
  seri.forEach(function (v, i) { var bh = Math.round((H - B - U) * v / mx), x0 = L + i * bw;
    var bar = sv("rect", { "class": "bar", x: (x0 + bw * .14).toFixed(1), width: (bw * .72).toFixed(1), y: H - B - bh, height: bh, rx: 2 });
    var tut = sv("rect", { "class": "tut", x: x0.toFixed(1), width: bw.toFixed(1), y: 0, height: H - B + 2 });
    var c = sv("g", { "class": "sutun", role: "button", tabindex: i === n - 1 ? "0" : "-1", "aria-label": gunler ? gunMetin(gunler[i], true) + ": " + v + " yeni mağaza" : etik[i] + ": " + v + " mağaza" }, tut, bar);
    c.addEventListener("focus", function () { goster(i); }); c.addEventListener("blur", function () { if (aktif === i) ipucuGizle(); });
    c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ac(i); } else if (oklaGez(sut, i, e.key)) e.preventDefault(); });
    sut.push(c); bars.push(bar); s.appendChild(c); });
  function indeks(e) { var r = s.getBoundingClientRect(); if (!r.width) return -1; var x = (e.clientX - r.left) / r.width * W - L; if (x < 0) return -1; return Math.max(0, Math.min(n - 1, Math.floor(x / bw))); }
  s.addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; var i = indeks(e); if (i < 0) ipucuGizle(); else if (i !== aktif) goster(i); });
  s.addEventListener("pointerdown", function (e) { sonTur = e.pointerType || "mouse"; onceki = aktif; if (sonTur === "touch") { var i = indeks(e); if (i >= 0) goster(i); } });
  s.addEventListener("pointerleave", function (e) { if (e.pointerType !== "touch") ipucuGizle(); });
  s.addEventListener("click", function (e) { var i = indeks(e); if (i < 0) return; if (sonTur === "touch" && onceki !== i) return; ac(i); });
  [0, Math.floor((n - 1) / 2), n - 1].forEach(function (i) { s.appendChild(sv("text", { x: Math.round(L + i * bw), y: H - 6, "text-anchor": i === 0 ? "start" : i === n - 1 ? "end" : "middle" }, etik[i])); });
  return s;
}
function hbListe(ogeler, toplam, mod, alan) {
  var mx = Math.max(1, Math.max.apply(null, ogeler.map(function (o) { return o.n; }))), satirlar = [], kap;
  function temizle() { sinifAyar(kap, "vurgu", false); satirlar.forEach(function (r) { sinifAyar(r, "etkin", false); }); }
  function goster(r, o, pct) { ipucuEtkin(temizle); sinifAyar(kap, "vurgu", true); satirlar.forEach(function (x) { sinifAyar(x, "etkin", x === r); }); ipucuGoster((o.et || o.ad) + " · " + o.n + " mağaza · %" + pct, r.querySelector ? r.querySelector(".hb-cubuk") || r : r); }
  var sonTur = "", onceki = null;
  kap = h("div", { "class": "hb grafik-alan" }, ogeler.map(function (o, i) { var pct = mod === "oran" ? o.oran : Math.round(o.n / Math.max(1, toplam) * 100);
    var r = h("div", { "class": "hb-satir", role: alan ? "button" : null, tabindex: alan ? (i === 0 ? "0" : "-1") : null, "aria-label": (o.et || o.ad) + ": " + o.n + " mağaza, yüzde " + pct },
      h("span", { "class": "hb-ad", title: o.et || o.ad }, o.et || o.ad), h("span", { "class": "hb-cubuk" }, h("i", { style: "width:" + (mod === "oran" ? o.oran : Math.round(o.n / mx * 100)) + "%" })), h("span", { "class": "mono muted" }, mod === "oran" ? "%" + o.oran + " (" + o.n + ")" : o.n + " · %" + pct));
    function ac() { if (alan) { var f = {}; f[alan] = o.ad; listeSuz("mag", f); git("magazalar"); } }
    r.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") goster(r, o, pct); });
    r.addEventListener("pointerleave", function (e) { if (e.pointerType !== "touch") ipucuGizle(); });
    r.addEventListener("pointerdown", function (e) { sonTur = e.pointerType || "mouse"; onceki = satirlar.filter(function (x) { return icinde(x, "etkin"); })[0] || null; if (sonTur === "touch") goster(r, o, pct); });
    r.addEventListener("click", function () { if (sonTur === "touch" && onceki !== r) return; ac(); });
    r.addEventListener("focus", function () { goster(r, o, pct); }); r.addEventListener("blur", function () { ipucuGizle(); });
    r.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ac(); } else if (alan && oklaGez(satirlar, i, e.key)) e.preventDefault(); });
    satirlar.push(r); return r; }));
  return kap;
}
function yigilBar(parcalar, toplam) {
  var renk = ["var(--c2)", "var(--c3)", "var(--c4)"];
  return h("div", null, h("div", { "class": "yigil", role: "img", "aria-label": parcalar.map(function (p) { return p[0] + " " + p[1]; }).join(", ") }, parcalar.map(function (p, i) { return h("i", { style: "width:" + (toplam ? Math.round(p[1] / toplam * 100) : 0) + "%;background:" + renk[i] }); })),
    h("div", { "class": "yatay", style: "margin-top:8px" }, parcalar.map(function (p, i) { return h("span", { "class": "muted", style: "font-size:13px" }, h("i", { style: "display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;background:" + renk[i] }), p[0] + ": " + p[1] + (toplam ? " (%" + Math.round(p[1] / toplam * 100) + ")" : "")); })));
}

/* ---- menü ---- */
function menuGruplari() {
  var uo = T.ben ? MR.uyeOzet(T.ben) : null;
  if (!uo || !uo.erisim) return [{ g: "Hesap", o: [{ r: "hesap", ad: "Üyelik", ik: "kisi" }, { r: "plan", ad: "Plan seçimi", ik: "liste" }, gbMenuOge()].concat(yoneticiMi() ? [gbYonMenuOge()] : []) }];
  return [{ g: "Radar", o: [{ r: "", ad: "Genel Bakış", ik: "panel" }, { r: "yeni", ad: "Yeni Mağazalar", ik: "radar" }, { r: "magazalar", ad: "Mağazalar", ik: "tablo" }] },
    { g: "Çalışma", o: [{ r: "listeler", ad: "Listeler", ik: "liste", yakinda: true }, { r: "alarmlar", ad: "Alarmlar", ik: "zil", yakinda: true }, { r: "disa-aktar", ad: "Dışa Aktar", ik: "indir" }] },
    { g: "Entegrasyon", o: [{ r: "mcp", ad: "MCP / Yapay zekâ", kisa: "MCP", ik: "mcp", yakinda: true }] },
    { g: "Hesap", o: [{ r: "hesap", ad: "Üyelik", ik: "kisi" }, { r: "ayarlar", ad: "Ayarlar", ik: "ayar" }, gbMenuOge()].concat(yoneticiMi() ? [{ r: "yonetici", ad: "Yönetici", ik: "ayar" }, gbYonMenuOge()] : []) }];
}
function menuDuz() { var o = []; menuGruplari().forEach(function (x) { x.o.forEach(function (i) { o.push(i); }); }); return o; }
function kabukDurum() { APP.setAttribute("data-dar", S.dar ? "1" : "0"); APP.setAttribute("data-menu", T.menu ? "1" : "0"); }
function yanCiz() {
  var cur = T.rota[0], p = paket();
  koy(YAN, 
    h("div", { "class": "yan-ust" }, h("button", { "class": "logo", type: "button", style: "border:0", "aria-label": S.dar ? "Menüyü genişlet" : "Mağaza Radarı", title: S.dar ? "Menüyü genişlet" : "", onclick: function () { if (S.dar) darDegis(); } }, logoImg()),
      h("div", { "class": "calisma" }, h("b", null, "Mağaza Radarı"), h("span", null, "Radar paneli")),
      h("button", { "class": "ikon-btn daralt", type: "button", id: "daralt", "aria-label": "Menüyü daralt", title: "Menüyü daralt", onclick: function () { darDegis(); var b = document.getElementById("genislet"); if (b) b.focus(); } }, ikon("sol")),
      h("button", { "class": "ikon-btn menu-ac", type: "button", "aria-label": "Menüyü kapat", onclick: function () { T.menu = false; kabukDurum(); } }, ikon("kapat"))),
    h("div", { "class": "genislet-kap" }, h("button", { "class": "ikon-btn", type: "button", id: "genislet", "aria-label": "Menüyü genişlet", title: "Menüyü genişlet", onclick: function () { darDegis(); var b = document.getElementById("daralt"); if (b) b.focus(); } }, ikon("sag"))),
    h("nav", { "class": "menu", "aria-label": "Ana gezinme" }, menuGruplari().map(function (gr) {
      return h("div", null, h("div", { "class": "grup-ad" }, gr.g), gr.o.map(function (o) {
        if (o.yakinda) return h("span", { "class": "yakinda-oge", role: "link", "aria-disabled": "true", "aria-label": o.ad + " yakında", title: o.ad + " yakında" }, ikon(o.ik), h("span", { "class": "ad" }, o.kisa || o.ad), h("span", { "class": "rozet" }, "Yakında"));
        return h("a", { href: "#/" + o.r, title: S.dar ? o.ad : null, "aria-current": cur === o.r ? "page" : null, onclick: function () { T.menu = false; kabukDurum(); } }, ikon(o.ik), h("span", { "class": "ad" }, o.ad), o.rz ? o.rzAd ? [h("span", { "class": "rozet vurgu", "aria-hidden": "true" }, String(o.rz)), h("span", { "class": "gorunmez" }, o.rzAd)] : h("span", { "class": "rozet" + (o.v && o.r === "alarmlar" ? " vurgu" : ""), "aria-label": o.rz + " adet" }, String(o.rz)) : null);
      }));
    })),
    h("div", { "class": "yan-alt yan-kul" },
      (T.ben && !MR.uyeOzet(T.ben).erisim) ? h("div", { "class": "cubuk-kap" }, h("b", { style: "color:var(--ink)" }, "Üyelik: " + MR.uyeOzet(T.ben).etiket), h("span", { id: "yan-odeme-not" }, (T.ben.durum === "odeme_bekliyor" && !T.izleBitti) ? ODEME_NOT : "Panele erişim ödeme onayından sonra açılır.")) : h("div", { "class": "cubuk-kap" }, h("b", { style: "color:var(--ink)" }, p.ad + " paketi"), PN.durum && PN.durum.csv ? h("span", { "class": "mono" }, "Kalan indirme: " + (PN.durum.csv.kalan == null ? "Sınırsız" : Number(PN.durum.csv.kalan).toLocaleString("tr-TR"))) : null),
      h("div", { "class": "kul-kart" }, h("span", { "class": "avatar", "aria-hidden": "true" }, bas()), h("span", { "class": "kul-metin" }, h("b", null, adGoster()), h("span", null, T.ben ? T.ben.eposta : "")))));
}
function ustCiz() {
  var cur = T.rota[0], ad = (menuDuz().filter(function (o) { return o.r === cur; })[0] || ({ ad: ({ plan: "Plan seçimi", yonetici: "Yönetici", giris: "Giriş", "geri-bildirim": "Geri bildirim", "geri-bildirimler": "Geri bildirimler", kaynaklar: "Kaynaklar" })[cur] || "Genel Bakış" })).ad;
  koy(UST, 
    h("button", { "class": "ikon-btn menu-ac", type: "button", id: "menu-ac", "aria-label": "Menüyü aç", "aria-expanded": String(T.menu), onclick: function () { T.menu = !T.menu; kabukDurum(); } }, ikon("menu")),
    h("nav", { "class": "kirinti", "aria-label": "Konum" }, h("span", null, "Mağaza Radarı"), h("span", { "class": "ayr" }, "/"), h("b", { id: "kirinti-son" }, ad)),
    h("button", { "class": "ara-dugme", type: "button", id: "ara-ac", onclick: paletAc, "aria-label": "Ara ve komut paleti, kısayol Ctrl veya Komut ile K" }, ikon("ara"), h("span", null, "Ara veya komut yaz"), h("kbd", null, "⌘K")),
    h("button", { "class": "ikon-btn", type: "button", id: "tema-dugme", "aria-label": "Tema: " + TEMA_AD[S.tema] + ". Değiştirmek için basın", title: "Tema: " + TEMA_AD[S.tema], onclick: temaDegis }, ikon("ay")),
    T.ben ? h("button", { "class": "btn kucuk cikis-ust", type: "button", id: "cikis-ust", "aria-label": "Çıkış yap", title: "Çıkış yap", onclick: cikisYap }, ikon("cikis"), h("span", { "class": "cikis-yazi" }, "Çıkış yap")) : null,
    h("div", { "class": "acilir-kap" }, h("button", { "class": "ikon-btn", type: "button", id: "kul-dugme", "aria-label": "Kullanıcı menüsü", "aria-expanded": String(T.kul), onclick: function () { T.kul = !T.kul; T.zil = false; ustCiz(); } }, h("span", { "class": "avatar", style: "width:30px;height:30px;font-size:13px" }, bas())),
      T.kul ? h("div", { "class": "acilir", id: "kul-panel", role: "menu" }, h("h3", null, adGoster()),
        h("a", { href: "#/hesap", onclick: function () { T.kul = false; } }, ikon("kisi"), "Üyelik"),
        T.ben && MR.uyeOzet(T.ben).erisim ? h("a", { href: "#/ayarlar", onclick: function () { T.kul = false; } }, ikon("ayar"), "Ayarlar") : null,
        h("button", { "class": "oge", type: "button", onclick: function () { T.kul = false; temaDegis(); } }, ikon("ay"), "Tema: " + TEMA_AD[S.tema]),
        h("button", { "class": "oge", type: "button", onclick: function () { T.kul = false; darDegis(); ustCiz(); } }, ikon("sol"), S.dar ? "Menüyü genişlet" : "Menüyü daralt"),
        h("button", { "class": "oge", type: "button", id: "cikis", onclick: cikisYap }, ikon("cikis"), "Çıkış yap")) : null));
}
function paletAc() { T.palet = true; T.paletQ = ""; T.paletI = 0; T.zil = false; T.kul = false; ustCiz(); paletCiz(); var i = doc.getElementById("palet-giris"); if (i && i.focus) i.focus(); }
function paletKapat() { T.palet = false; koy(PAL); }
function paletOgeler() {
  var q = MR.kat(T.paletQ.trim()), out = [];
  function eslesir(t) { return !q || MR.kat(t).indexOf(q) >= 0; }
  menuDuz().forEach(function (o) { if (!o.yakinda && eslesir(o.ad)) out.push({ gr: "Sayfalar", ad: o.ad, ik: o.ik, yap: function () { git(o.r); } }); });
  [["Temayı değiştir (şu an: " + TEMA_AD[S.tema] + ")", "ay", temaDegis], [S.dar ? "Menüyü genişlet" : "Menüyü daralt", "sol", darDegis], ["CSV dışa aktar", "indir", function () { git("disa-aktar"); }], ["Üyelik durumu", "kisi", function () { git("hesap"); }], ["Çıkış yap", "kapat", cikisYap]].forEach(function (a) { if (eslesir(a[0])) out.push({ gr: "İşlemler", ad: a[0], ik: a[1], yap: a[2] }); });
  return out;
}
function paletListe() {
  PALOGE = paletOgeler(); if (T.paletI >= PALOGE.length) T.paletI = Math.max(0, PALOGE.length - 1);
  var son = "", ch = [];
  PALOGE.forEach(function (o, i) { if (o.gr !== son) { son = o.gr; ch.push(h("div", { "class": "palet-grup" }, o.gr)); } ch.push(h("button", { "class": "palet-oge", type: "button", role: "option", "aria-selected": String(i === T.paletI), "data-i": String(i), onclick: function () { paletCalistir(i); } }, ikon(o.ik), h("span", null, o.ad), o.alt ? h("small", { "class": "mono" }, o.alt) : null)); });
  if (!PALOGE.length) ch.push(h("p", { "class": "muted", style: "padding:14px" }, "Sonuç yok. Başka bir sözcük deneyin."));
  koy(PALLISTE, ch);
}
function paletCalistir(i) { var o = PALOGE[i]; if (!o) return; paletKapat(); o.yap(); }
function paletCiz() {
  if (!T.palet) { koy(PAL); return; }
  PALLISTE = h("div", { "class": "palet-liste", role: "listbox", id: "palet-liste", "aria-label": "Sonuçlar" });
  var giris = h("input", { id: "palet-giris", type: "text", placeholder: "Sayfa veya işlem ara…", "aria-label": "Komut paleti", autocomplete: "off", value: T.paletQ,
    oninput: function (e) { T.paletQ = e.target.value; T.paletI = 0; paletListe(); },
    onkeydown: function (e) { if (e.key === "ArrowDown") { e.preventDefault(); T.paletI = Math.min(PALOGE.length - 1, T.paletI + 1); paletListe(); } else if (e.key === "ArrowUp") { e.preventDefault(); T.paletI = Math.max(0, T.paletI - 1); paletListe(); } else if (e.key === "Enter") { e.preventDefault(); paletCalistir(T.paletI); } } });
  koy(PAL, h("div", { "class": "palet-kap", onclick: function (e) { if (e.target.className === "palet-kap") paletKapat(); } }, h("div", { "class": "palet", role: "dialog", "aria-modal": "true", "aria-label": "Komut paleti" }, giris, PALLISTE)));
  paletListe();
}

/* ================= PANEL: gerçek veri (API v3: /api/panel/*) ================= */
var PN = { durum: null, gb: { yuk: "", veri: null, hata: "" }, filtre: null, filtreYuk: "", ayar: null, ayarYuk: "", liste: {}, csv: { f: { altyapi: "", sektor: "", sehir: "", kanal: "", bas: "", bit: "", q: "" }, bilgi: null, yuk: "", hata: "", son: "", istendi: "" } };
/* ---- sektör etiketi + "mağaza olmayanları gizle" (varsayılan GİZLE; tercih hesapta kalıcıdır) ---- */
var SEKTOR_AD = { "magaza-degil": "Mağaza değil (hizmet/kurum)" };
function sektorAd(v) { return typeof v === "string" && SEKTOR_AD.hasOwnProperty(v) ? SEKTOR_AD[v] : v; }
function secSek(a) { return (a || []).map(function (x) { return [x.ad, sektorAd(x.ad) + " (" + x.adet.toLocaleString("tr-TR") + ")"]; }); }
function mnTercih() { return PN.mnTercih === true || PN.mnTercih === false ? PN.mnTercih : (PN.durum && typeof PN.durum.mn_goster === "boolean" ? PN.durum.mn_goster : (T.ben && typeof T.ben.mn_goster === "boolean" ? T.ben.mn_goster : false)); }
function mnYenile() {
  var G = PN.gb; G.yuk = ""; G.veri = null; PN.filtre = null; PN.filtreYuk = "";
  Object.keys(PN.liste).forEach(function (k) { var L = PN.liste[k]; L.yuk = ""; L.veri = null; L.hata = ""; L.sayfa = 1; if (L.f && L.f.sektor === "magaza-degil") L.f.sektor = ""; });
  if (PN.csv.f.sektor === "magaza-degil") PN.csv.f.sektor = "";
  PN.csv.bilgi = null; PN.csv.istendi = ""; PN.csv.son = ""; PN.csv.hata = "";
}
function mnDegistir(goster) {
  if (PN.mnYuk) return; PN.mnYuk = true; PN.mnHata = ""; /* düğme devre dışı bırakılmaz: odak kaybolmasın */
  API.panelTercih(goster).then(function (r) {
    PN.mnYuk = false; var v = r && typeof r.mn_goster === "boolean" ? r.mn_goster : goster; PN.mnTercih = v;
    if (PN.durum) PN.durum.mn_goster = v; if (T.ben) T.ben.mn_goster = v; mnYenile(); PN.mnOdak = Date.now(); T.odak = ["id", "mn-gizle"]; bildir(v ? "Mağaza olmayan siteler gösteriliyor" : "Mağaza olmayan siteler gizlendi"); ciz();
  }, function (e) { PN.mnYuk = false; PN.mnHata = (e && e.mesaj) || "Tercih kaydedilemedi."; T.odak = ["id", "mn-gizle"]; ciz(); });
}
function mnSerit(kaynak) {
  var goster = kaynak && typeof kaynak.mn_goster === "boolean" ? kaynak.mn_goster : mnTercih(), gizle = !goster, n = kaynak && typeof kaynak.mn_gizlenen === "number" ? kaynak.mn_gizlenen : 0;
  /* veri yeniden yüklenirken sayfa baştan çizilir: odak anahtarda kalsın (en çok 4 sn) */
  if (PN.mnOdak) { if (Date.now() - PN.mnOdak > 4000 || kaynak) PN.mnOdak = 0; g.setTimeout(function () { odakGeri(["id", "mn-gizle"]); }, 0); }
  return h("div", { "class": "mn-serit", id: "mn-serit" },
    h("span", { "class": "mn-et", id: "mn-et" }, "Mağaza olmayanları gizle"),
    anahtarDugme("mn-gizle", gizle, function (v) { mnDegistir(!v); }, "Mağaza olmayanları gizle", false),
    h("span", { "class": "muted mn-not", id: "mn-not", role: "status" }, gizle ? (n > 0 ? n.toLocaleString("tr-TR") + " mağaza olmayan site gizlendi · " : "Hizmet ve kurum siteleri gizli · ") : "Hizmet ve kurum siteleri de listede", gizle ? h("button", { "class": "btn-link", type: "button", id: "mn-goster", onclick: function () { mnDegistir(true); } }, "Göster") : null),
    PN.mnHata ? h("span", { "class": "mn-hata", id: "mn-hata", role: "alert" }, PN.mnHata) : null);
}
function listeK(k) { return PN.liste[k] || (PN.liste[k] = { f: { altyapi: "", sektor: "", sehir: "", kanal: "", bas: "", bit: "", q: "" }, sirala: "ilk_gorulme:desc", sayfa: 1, yuk: "", veri: null, hata: "" }); }
function panelHata(e, hedef) {
  if (e && e.durum === 401) { T.ben = null; git("giris"); ciz(); return; }
  if (e && e.durum === 403 && e.hata === "uyelik_gerekli") { benYenile(function () { git("hesap"); ciz(); }); return; }
  var m = (e && e.mesaj) || "İstek tamamlanamadı."; if (e && e.durum === 429 && e.tekrar_sn) m += bekleNot(e);
  hedef.yuk = "hata"; hedef.hata = m; ciz();
}
function zamanTr(iso) { if (!iso) return ""; try { if (/^\d{4}-\d{2}-\d{2}T/.test(String(iso))) { var z = trZaman(iso); if (z) return z; } var d = new Date(iso); if (isNaN(d.getTime())) return ""; return d.toLocaleString("tr-TR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }); } catch (e) { return ""; } }
function veriZamanNot(z) { var t = zamanTr(z); return t ? h("p", { "class": "muted veri-zaman", style: "font-size:13px" }, "Veri güncelleme: " + t) : null; }
function durumYukle() { if (PN.durumIstendi) return; PN.durumIstendi = true; API.panelDurum().then(function (d) { PN.durum = d; ciz(); }, function () { PN.durumIstendi = false; }); }
function filtreYukle() { if (PN.filtreYuk) return; PN.filtreYuk = "yukleniyor"; API.panelFiltre().then(function (d) { PN.filtre = d; PN.filtreYuk = "hazir"; ciz(); }, function () { PN.filtre = { altyapi: [], sektor: [], sehir: [], kanal: ["eposta", "telefon", "whatsapp"], sirala: [] }; PN.filtreYuk = "hazir"; ciz(); }); }
function sorgu(L, ekstra) {
  var f = L.f, q = { altyapi: f.altyapi, sektor: f.sektor, sehir: f.sehir, kanal: f.kanal, ilk_gorulme_bas: f.bas, ilk_gorulme_bit: f.bit, q: f.q.length >= 2 ? f.q : "" };
  Object.keys(ekstra || {}).forEach(function (k) { q[k] = ekstra[k]; }); return q;
}
function listeYukle(k) {
  var L = listeK(k); if (L.yuk === "yukleniyor") return; L.yuk = "yukleniyor"; L.hata = ""; var sira = ++PN.sira || (PN.sira = 1);
  L.sira = sira;
  var q = sorgu(L, { sayfa: L.sayfa, boyut: S.boyut });
  if (k === "mag") q.sirala = L.sirala; else { q.tur = L.tur || YENI_VARSAYILAN; q.baslangic = L.f.bas; q.bitis = L.f.bit; q.ilk_gorulme_bas = ""; q.ilk_gorulme_bit = ""; }
  (k === "mag" ? API.panelMagazalar(q) : API.panelYeni(q)).then(function (d) { if (L.sira !== sira) return; L.veri = d; L.yuk = "hazir"; ciz(); }, function (e) { if (L.sira !== sira) return; panelHata(e, L); });
}
var YENI_VARSAYILAN = "yeni_ve_muhtemelen_yeni";
var YENI_TANIM = "Yeni mağaza: alan adı, radarın tespitinden en fazla 60 gün önce kaydedilmiş mağazadır. Muhtemelen yeni: mağaza içi ilk içerik tarihi son 60 gün içinde olan mağazadır. Tarihler kamuya açık kayıtlardan alınır; kesinlik garanti edilmez.";
function listeYenile(k) { var L = listeK(k); L.yuk = ""; L.veri = null; ciz(); }
/* Tarih alanı: gg.aa.yyyy metin girişi; süzgece ISO (yyyy-aa-gg) gider. */
function trTarihIso(t) {
  var m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(t || "").trim()); if (!m) return null;
  var d = +m[1], a = +m[2], y = +m[3], dt = new Date(Date.UTC(y, a - 1, d));
  if (y < 2000 || y > 2100 || dt.getUTCFullYear() !== y || dt.getUTCMonth() !== a - 1 || dt.getUTCDate() !== d) return null;
  return y + "-" + (a < 10 ? "0" : "") + a + "-" + (d < 10 ? "0" : "") + d;
}
function isoTr(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || "")); return m ? m[3] + "." + m[2] + "." + m[1] : ""; }
function tarihAlan(id, etiket, iso, ayarla) {
  var hata = h("span", { "class": "muted", id: id + "-hata", role: "alert", style: "display:none;color:var(--down)" }, "Tarihi gg.aa.yyyy biçiminde yazın.");
  var gir = h("input", { type: "text", id: id, value: isoTr(iso), placeholder: "gg.aa.yyyy", inputmode: "numeric", autocomplete: "off", maxlength: "10", "aria-describedby": id + "-hata" });
  function kontrol() {
    var t = String(gir.value || "").trim();
    if (t === "") { hata.style.display = "none"; gir.removeAttribute("aria-invalid"); if (iso) g.setTimeout(function () { ayarla(""); }, 0); return; }
    var v = trTarihIso(t);
    if (v === null) { hata.style.display = ""; gir.setAttribute("aria-invalid", "true"); return; }
    hata.style.display = "none"; gir.removeAttribute("aria-invalid"); if (v !== iso) g.setTimeout(function () { ayarla(v); }, 0);
  }
  gir.addEventListener("change", kontrol);
  gir.addEventListener("input", function () { var d = String(gir.value || "").replace(/[^\d]/g, "").slice(0, 8), o = d; if (d.length > 4) o = d.slice(0, 2) + "." + d.slice(2, 4) + "." + d.slice(4); else if (d.length > 2) o = d.slice(0, 2) + "." + d.slice(2); if (o !== gir.value && /^[\d.]*$/.test(gir.value)) gir.value = o; });
  return h("label", { "class": "alan", "for": id }, etiket, gir, hata);
}
/* Mağazalar / Yeni Mağazalar: sade çip süzgeç çubuğu + açılır gelişmiş panel. Alan kimlikleri (k-q, k-altyapı...) eskisiyle aynı. */
function suzgecCip(k) {
  var L = listeK(k), F = PN.filtre || { altyapi: [], sektor: [], sehir: [], kanal: [], sirala: [] };
  function sec(a) { return a.map(function (x) { return [x.ad, x.ad + " (" + x.adet.toLocaleString("tr-TR") + ")"]; }); }
  function degis(alan, v) { L.f[alan] = v; L.sayfa = 1; L.yuk = ""; L.veri = null; ciz(); }
  var kanalSec = ["eposta", "telefon", "whatsapp"].map(function (x) { return [x, MR.KANALLAR[x]]; });
  function cipSec(id, et, ops, alan) { var l = secici(id, et, ops, L.f[alan], function (v) { degis(alan, v); }, et); l.className = "alan cip-sec" + (L.f[alan] ? " dolu" : ""); return l; }
  var etkin = Object.keys(L.f).filter(function (a) { return a !== "q" && !!L.f[a]; }).length + (L.f.q ? 1 : 0);
  var tarihEtkin = (L.f.bas ? 1 : 0) + (L.f.bit ? 1 : 0);
  var gelAcik = L.gelAcik === undefined ? !!(L.f.bas || L.f.bit) : L.gelAcik;
  function temizle() { Object.keys(L.f).forEach(function (a) { L.f[a] = ""; }); L.sayfa = 1; L.yuk = ""; L.veri = null; ciz(); }
  var ara = h("label", { "class": "alan arama", "for": k + "-q" }, h("span", { "class": "gorunmez" }, "Alan adında ara"), ikon("ara"), h("input", { type: "search", id: k + "-q", value: L.f.q, placeholder: "Alan adında ara (en az 2 harf)", autocomplete: "off" }));
  return h("form", { "class": "suzgec cip-bar", role: "search", "aria-label": "Süzgeçler", onsubmit: function (e) { if (e && e.preventDefault) e.preventDefault(); var i = doc.getElementById(k + "-q"); degis("q", i ? i.value.trim() : ""); } },
    h("div", { "class": "cip-satir" }, ara,
      h("button", { "class": "btn ana kucuk", type: "submit", id: k + "-ara" }, "Ara"),
      h("div", { "class": "cip-kay" },
        cipSec(k + "-altyapi", "Altyapı", sec(F.altyapi), "altyapi"), cipSec(k + "-sektor", "Sektör", secSek(F.sektor), "sektor"),
        cipSec(k + "-sehir", "Şehir", sec(F.sehir), "sehir"), cipSec(k + "-kanal", "İletişim türü", kanalSec, "kanal"),
      h("button", { "class": "btn kucuk gel-dugme", type: "button", id: k + "-gelismis", "aria-expanded": String(gelAcik), "aria-controls": k + "-gel", onclick: function () { L.gelAcik = !gelAcik; ciz(); } },
        ikon("suz"), "Tarih", tarihEtkin ? h("span", { "class": "etkin-say", id: k + "-etkin", "aria-label": tarihEtkin + " etkin tarih süzgeci" }, String(tarihEtkin)) : null))),
    h("div", { "class": "gel-panel" + (gelAcik ? " acik" : ""), id: k + "-gel", hidden: gelAcik ? null : "" },
      h("div", { "class": "formgrid" },
        tarihAlan(k + "-bas", k === "yeni" ? "Başlangıç" : "İlk görülme: başlangıç", L.f.bas, function (v) { degis("bas", v); }),
        tarihAlan(k + "-bit", k === "yeni" ? "Bitiş" : "İlk görülme: bitiş", L.f.bit, function (v) { degis("bit", v); }))),
    etkin ? h("div", { "class": "yatay" }, h("button", { "class": "btn kucuk", type: "button", id: k + "-temizle", onclick: temizle }, "Süzgeçleri temizle (" + etkin + ")")) : null);
}
function suzgecBar(k, o) {
  if (k !== "csv") return suzgecCip(k);
  var L = k === "csv" ? PN.csv : listeK(k), F = PN.filtre || { altyapi: [], sektor: [], sehir: [], kanal: [], sirala: [] };
  function sec(a) { return a.map(function (x) { return [x.ad, x.ad + " (" + x.adet.toLocaleString("tr-TR") + ")"]; }); }
  function degis(alan, v) { L.f[alan] = v; L.sayfa = 1; if (k === "csv") { PN.csv.bilgi = null; PN.csv.istendi = ""; PN.csv.son = ""; PN.csv.hata = ""; } else { L.yuk = ""; L.veri = null; } ciz(); }
  var kanalSec = ["eposta", "telefon", "whatsapp"].map(function (x) { return [x, MR.KANALLAR[x]]; });
  var form = h("form", { "class": "suzgec", role: "search", "aria-label": "Süzgeçler", onsubmit: function (e) { if (e && e.preventDefault) e.preventDefault(); var i = doc.getElementById(k + "-q"); degis("q", i ? i.value.trim() : ""); } },
    h("div", { "class": "formgrid" },
      h("label", { "class": "alan", "for": k + "-q" }, "Alan adında ara", h("input", { type: "search", id: k + "-q", value: L.f.q, placeholder: "en az 2 harf", autocomplete: "off" })),
      secici(k + "-altyapi", "Altyapı", sec(F.altyapi), L.f.altyapi, function (v) { degis("altyapi", v); }, "Tümü"),
      secici(k + "-sektor", "Sektör", secSek(F.sektor), L.f.sektor, function (v) { degis("sektor", v); }, "Tümü"),
      secici(k + "-sehir", "Şehir", sec(F.sehir), L.f.sehir, function (v) { degis("sehir", v); }, "Tümü"),
      secici(k + "-kanal", "İletişim türü", kanalSec, L.f.kanal, function (v) { degis("kanal", v); }, "Tümü"),
      tarihAlan(k + "-bas", k === "yeni" ? "Başlangıç" : "İlk görülme: başlangıç", L.f.bas, function (v) { degis("bas", v); }),
      tarihAlan(k + "-bit", k === "yeni" ? "Bitiş" : "İlk görülme: bitiş", L.f.bit, function (v) { degis("bit", v); })),
    h("div", { "class": "yatay" }, h("button", { "class": "btn ana", type: "submit", id: k + "-ara" }, "Ara"),
      h("button", { "class": "btn", type: "button", id: k + "-temizle", onclick: function () { Object.keys(L.f).forEach(function (a) { L.f[a] = ""; }); L.sayfa = 1; if (k === "csv") { PN.csv.bilgi = null; PN.csv.istendi = ""; PN.csv.son = ""; } else { L.yuk = ""; L.veri = null; } ciz(); } }, "Süzgeçleri temizle")));
  /* Dar ekranda süzgeçler katlanır: liste ilk ekranda görünür; etkin süzgeç varsa açık gelir. */
  if (!(g.matchMedia && g.matchMedia("(max-width:760px)").matches)) return form;
  var n = Object.keys(L.f).filter(function (a) { return !!L.f[a]; }).length, acik = L.suzAcik === undefined ? n > 0 : L.suzAcik;
  return h("details", { "class": "suzgec-kat", id: k + "-suzgec-kat", open: acik ? "" : null, ontoggle: function (e) { L.suzAcik = !!(e && e.target && e.target.open); } },
    h("summary", null, "Süzgeçler" + (n ? " (" + n + " etkin)" : "")), form);
}
function kanalHucre(m) {
  var t = (m.kanal_turleri || []).filter(function (x) { return x !== "adres"; }), kur = m.kurumsal_iletisim === "dogrulandi";
  if (kur) {
    var chip = h("span", { "class": "chip kurumsal" }, MR.iletisimEtiketi(m) || "İletişim");
    var on = Array.isArray(m.on_izleme) ? m.on_izleme.filter(function (x) { return x && typeof x.deger === "string" && x.deger && x.tur !== "adres"; }) : [];
    return h("span", { "class": "iletisim-hucre" }, chip, on.length ? on.map(function (x) { return h("span", { "class": "on-deger mono", title: (MR.KANALLAR[x.tur] || x.tur) + ": " + x.deger, "data-on": x.tur }, x.deger); }) : (t.length ? " " + t.map(function (x) { return MR.KANALLAR[x] || x; }).join(", ") : " —"));
  }
  return h("span", { "class": "iletisim-hucre" }, httpsMi(m.iletisim_sayfasi_url) ? null : "—", httpsMi(m.iletisim_sayfasi_url) ? h("a", { "class": "sayfa-baglanti", href: m.iletisim_sayfasi_url, target: "_blank", rel: "noopener noreferrer", onclick: durdur, onkeydown: durdur }, "İletişim sayfası →") : null);
}
/* Alan adı doğrulaması: yalnız harf/rakam/tire etiketleri ve noktalar; şema, yol, kullanıcı bilgisi, boşluk, port yok. */
function siteUrl(a) { var d = typeof a === "string" ? a.trim().toLowerCase() : ""; return d.length <= 253 && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])$/.test(d) ? "https://" + d : ""; }
function durdur(e) { if (e && e.stopPropagation) e.stopPropagation(); }
/* ---- Mağaza kartı / liste görünümü (görsel değerler yalnız CSS değişkenlerinden) ---- */
function goreliTarih(iso) {
  var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso == null ? "" : iso)); if (!m) return "";
  var t = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])), n = new Date(); n = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  var f = Math.round((n - t) / 86400000); if (!isFinite(f)) return "";
  if (f <= 0) return f < 0 ? MR.trTarih(iso) : "bugün"; if (f === 1) return "dün"; if (f < 7) return f + " gün önce";
  if (f < 30) return Math.floor(f / 7) + " hafta önce"; if (f < 365) return Math.floor(f / 30) + " ay önce"; return Math.floor(f / 365) + " yıl önce";
}
function avatarHarf(a) { var c = String(a == null ? "" : a).replace(/^www\./i, "").charAt(0); return c ? c.toLocaleUpperCase("tr-TR") : "?"; }
function avatarRenk(m) { var t = String((m && m.altyapi) || (m && m.alan_adi) || ""), x = 0; for (var i = 0; i < t.length; i++) x = (x * 31 + t.charCodeAt(i)) % 6; return "av" + x; }
function kopyalaMetin(metin, ad) {
  var nav = g.navigator; if (!nav || !nav.clipboard || !nav.clipboard.writeText) { bildir("Kopyalanamadı"); return; }
  nav.clipboard.writeText(String(metin)).then(function () { bildir("Kopyalandı: " + ad); }, function () { bildir("Kopyalanamadı"); });
}
function kartKanallar(m) {
  var kur = m.kurumsal_iletisim === "dogrulandi", t = (m.kanal_turleri || []).filter(function (x) { return x !== "adres"; });
  var on = Array.isArray(m.on_izleme) ? m.on_izleme.filter(function (x) { return x && typeof x.deger === "string" && x.deger && x.tur !== "adres"; }) : [];
  var IK = { eposta: "eposta", telefon: "telefon", whatsapp: "sohbet" }, ogeler = [];
  if (kur && on.length) on.forEach(function (x) {
    var ad = MR.KANALLAR[x.tur] || x.tur;
    ogeler.push(h("button", { "class": "kanal-kopya on-deger", type: "button", "data-on": x.tur, title: ad + ": " + x.deger + " (kopyala)", "aria-label": ad + " değerini kopyala: " + x.deger,
      onclick: function (e) { durdur(e); kopyalaMetin(x.deger, ad); }, onkeydown: durdur }, ikon(IK[x.tur] || "eposta"), h("span", { "class": "kanal-metin mono" }, x.deger)));
  });
  else if (kur && t.length) ogeler.push(h("span", { "class": "kanal-not" }, t.map(function (x) { return MR.KANALLAR[x] || x; }).join(", ")));
  if (httpsMi(m.iletisim_sayfasi_url)) ogeler.push(h("a", { "class": "sayfa-baglanti", href: m.iletisim_sayfasi_url, target: "_blank", rel: "noopener noreferrer", onclick: durdur, onkeydown: durdur }, "İletişim sayfası →"));
  if (!ogeler.length) ogeler.push(h("span", { "class": "muted" }, "—"));
  return h("div", { "class": "mk-kanal" }, ogeler);
}
function magazaKarti(m, i, anim) {
  var ad = m.alan_adi == null ? "" : String(m.alan_adi), gt = goreliTarih(m.ilk_gorulme), yazi = [sektorAd(m.sektor), m.sehir].filter(Boolean).join(" · ");
  return h("article", { "class": "mk satir-tikla" + (anim ? " mk-anim" : ""), style: "--i:" + Math.min(i, 11), "data-alan": ad, tabindex: "0", "aria-label": ad + " ayrıntısını aç", "aria-haspopup": "dialog",
    onclick: function () { cekAc(m); },
    onkeydown: function (e) { if (e && e.target === e.currentTarget && (e.key === "Enter" || e.key === " " || e.key === "Spacebar")) { if (e.preventDefault) e.preventDefault(); cekAc(m); } } },
    h("div", null,
      h("div", { "class": "mk-ust" }, h("span", { "class": "avatar " + avatarRenk(m), "aria-hidden": "true" }, avatarHarf(ad)), m.altyapi ? h("span", { "class": "rozet-alt" }, m.altyapi) : null),
      h("h3", { "class": "mk-baslik" }, h("span", { "class": "mk-ad" }, ad || "—")),
      yazi ? h("p", { "class": "mk-yazi" }, yazi) : null),
    h("footer", { "class": "mk-alt" }, h("span", { "class": "mk-zaman", title: m.ilk_gorulme ? MR.trTarih(m.ilk_gorulme) : null }, gt || "—"), kartKanallar(m)));
}
function gorunumAl() { return DEPO.al("mr.gorunum.v1", "kart") === "tablo" ? "tablo" : "kart"; }
function magaListe(k, ms) {
  var L = listeK(k), tablo = gorunumAl() === "tablo";
  if (tablo) return magazaTablo(ms);
  var anim = L.animGor !== L.veri; L.animGor = L.veri;
  return h("div", { "class": "mk-izgara", id: "mag-kartlar" }, ms.map(function (m, i) { return magazaKarti(m, i, anim); }));
}
function gorunumAnahtar() {
  var t = gorunumAl();
  function sec(v) { return function () { if (gorunumAl() !== v) { DEPO.yaz("mr.gorunum.v1", v); ciz(); } }; }
  return h("div", { "class": "segment kucuk", role: "group", "aria-label": "Görünüm" },
    h("button", { type: "button", id: "gorunum-kart", "aria-pressed": String(t === "kart"), onclick: sec("kart") }, "Kart"),
    h("button", { type: "button", id: "gorunum-tablo", "aria-pressed": String(t === "tablo"), onclick: sec("tablo") }, "Tablo"));
}
function bilgiAcilir(metin, id) {
  return h("details", { "class": "bilgi-ac", id: id || null }, h("summary", { "aria-label": "Bilgi" }, ikon("bilgi")), h("div", { "class": "bilgi-ic" }, metin));
}
function magazaTablo(ms) {
  return h("div", { "class": "tablo-kap" }, h("table", { "class": "onizle mag", id: "mag-tablo" }, h("thead", null, h("tr", null, ["Alan adı", "Altyapı", "Sektör", "Şehir", "İlk görülme"].concat(["İletişim"]).map(function (t) { return h("th", { scope: "col" }, t); }))),
    h("tbody", null, ms.map(function (m) {
      return h("tr", { "class": "satir-tikla", "data-alan": m.alan_adi, tabindex: "0", "aria-label": m.alan_adi + " ayrıntısını aç", "aria-haspopup": "dialog",
        onclick: function () { cekAc(m); },
        onkeydown: function (e) { if (e && e.target === e.currentTarget && (e.key === "Enter" || e.key === " " || e.key === "Spacebar")) { if (e.preventDefault) e.preventDefault(); cekAc(m); } } },
        h("td", { "data-et": "Alan adı" }, h("span", { "class": "mono alan-ad" }, m.alan_adi)),
        h("td", { "data-et": "Altyapı" }, m.altyapi || "—"), h("td", { "data-et": "Sektör" }, sektorAd(m.sektor) || "—"), h("td", { "data-et": "Şehir" }, m.sehir || "—"), h("td", { "class": "mono", "data-et": "İlk görülme" }, MR.trTarih(m.ilk_gorulme)), h("td", { "data-et": "İletişim" }, kanalHucre(m)));
    }))));
}
function sayfalama(L, toplam, boyut) {
  var top = Math.max(1, Math.ceil(toplam / boyut)), n = L.sayfa;
  function git2(x) { L.sayfa = Math.max(1, Math.min(top, x)); L.yuk = ""; ciz(); }
  return h("nav", { "class": "sayfalama", "aria-label": "Sayfalama" }, h("span", { "class": "muted", id: "sayfa-bilgi" }, toplam ? ((n - 1) * boyut + 1) + "–" + Math.min(toplam, n * boyut) + " / " + toplam.toLocaleString("tr-TR") : "0 sonuç"),
    h("button", { "class": "btn kucuk", type: "button", id: "onceki", disabled: n <= 1 ? true : null, onclick: function () { git2(n - 1); } }, "Önceki"), h("span", { "class": "mono" }, n + " / " + top),
    h("button", { "class": "btn kucuk", type: "button", id: "sonraki", disabled: n >= top ? true : null, onclick: function () { git2(n + 1); } }, "Sonraki"));
}
function listeGovde(k) {
  var L = listeK(k);
  if (L.yuk === "" ) { g.setTimeout(function () { listeYukle(k); }, 0); return iskeletler(4); }
  if (L.yuk === "yukleniyor") return iskeletler(4);
  if (L.yuk === "hata") return h("div", { "class": "kart bos", role: "alert", id: "liste-hata" }, h("h2", null, "Liste yüklenemedi"), h("p", null, L.hata, " Yeniden dene düğmesine basın."), h("button", { "class": "btn ana", type: "button", id: "yeniden", onclick: function () { listeYenile(k); } }, "Yeniden dene"));
  var d = L.veri || { magazalar: [], toplam: 0 };
  if (k === "yeni" && L.tur === "diger") return [h("section", { "class": "kart yigin", id: "diger-kart" }, h("h2", null, "Radara eklenen diğer mağazalar"), h("p", { "class": "sayi-buyuk mono", id: "diger-say" }, d.toplam.toLocaleString("tr-TR")), h("p", { "class": "muted" }, "Bu mağazalar yeni ya da muhtemelen yeni olarak sunulmaz; liste burada gösterilmez. Bu mağazalara Mağazalar sayfasından ulaşabilirsiniz."), h("a", { "class": "btn", href: "#/magazalar", id: "diger-git" }, "Mağazalar sayfasına git")), veriZamanNot(d.veri_zamani)];
  if (!d.magazalar.length) return bosKutu("Sonuç yok", k === "yeni" ? "Bu tarih aralığında ve süzgeçlerle yeni mağaza görünmüyor. Aralığı genişletmeyi deneyin." : "Bu süzgeçlerle eşleşen mağaza yok. Süzgeçleri gevşetmeyi deneyin.", h("button", { "class": "btn", type: "button", onclick: function () { Object.keys(L.f).forEach(function (a) { L.f[a] = ""; }); L.sayfa = 1; L.yuk = ""; ciz(); } }, "Süzgeçleri temizle"));
  return [h("div", { "class": "liste-ust" }, h("p", { "class": "muted", id: "sonuc-say", role: "status" }, "Sonuç: " + d.toplam.toLocaleString("tr-TR") + " mağaza" + (typeof d.kurumsal_eposta_sayisi === "number" ? " · E-postası olan: " + d.kurumsal_eposta_sayisi.toLocaleString("tr-TR") : ""), (k === "yeni" && d.baslangic ? h("span", { "class": "tarih-aralik" }, " · " + MR.trTarih(d.baslangic) + " – " + MR.trTarih(d.bitis)) : null)), kvkkAcilir(), gorunumAnahtar()),
    magaListe(k, d.magazalar), sayfalama(L, d.toplam, d.boyut || S.boyut), veriZamanNot(d.veri_zamani)];
}
var KISA_SEKME = { yeni_ve_muhtemelen_yeni: "Tümü", yeni: "Yeni", muhtemelen_yeni: "Muhtemelen", diger: "Diğer" };
function yeniSekmeler() {
  var L = listeK("yeni"), say = (L.sayilar || {}), tur = L.tur || YENI_VARSAYILAN;
  var S0 = [[YENI_VARSAYILAN, "Yeni ve muhtemelen yeni", (say.yeni != null && say.muhtemelen_yeni != null) ? say.yeni + say.muhtemelen_yeni : null], ["yeni", "Yeni", say.yeni], ["muhtemelen_yeni", "Muhtemelen yeni", say.muhtemelen_yeni], ["diger", "Radara eklenen diğer", say.diger]];
  return h("div", { "class": "segment", role: "group", "aria-label": "Mağaza türü", id: "yeni-sekmeler" }, S0.map(function (x) {
    return h("button", { "class": "sekme", type: "button", "aria-label": x[1] + (x[2] != null ? " " + x[2] : ""), "data-tur": x[0], "aria-pressed": String(tur === x[0]), onclick: function () { L.tur = x[0]; L.sayfa = 1; L.yuk = ""; L.veri = null; ciz(); } }, h("span", { "class": "et-uzun" }, x[1]), h("span", { "class": "et-kisa", "aria-hidden": "true" }, KISA_SEKME[x[0]] || x[1]), x[2] != null ? h("span", { "class": "muted mono" }, " " + Number(x[2]).toLocaleString("tr-TR")) : null);
  }));
}
function ekranYeni() {
  filtreYukle(); durumYukle(); var L = listeK("yeni"); if (!L.tur) L.tur = YENI_VARSAYILAN;
  var d = L.veri, tanim = (d && d.tanim) || YENI_TANIM;
  if (d && d.sayilar) L.sayilar = d.sayilar;
  return [baslik("Yeni Mağazalar", "Seçili aralıkta radara eklenen mağazalar (varsayılan son 7 gün).", h("button", { "class": "btn", type: "button", id: "yenile", onclick: function () { listeYenile("yeni"); } }, "Yenile")),
    
    d && d.yenilik_bilinmiyor ? h("div", { "class": "bant bilgi", role: "status", id: "yenilik-yok" }, "Yenilik bilgisi bu veri kopyasında henüz hazır değil; mağazalar yeni olarak işaretlenmiyor.") : null,
    mnSerit(d), h("div", { "class": "yeni-ust" }, yeniSekmeler(), bilgiAcilir(tanim, "yeni-tanim")), suzgecBar("yeni"), listeGovde("yeni")];
}
function ekranMagazalar() {
  filtreYukle(); var L = listeK("mag");
  var sirala = (PN.filtre && PN.filtre.sirala && PN.filtre.sirala.length ? PN.filtre.sirala : ["ilk_gorulme:desc", "ilk_gorulme:asc", "alan_adi:asc", "alan_adi:desc", "altyapi:asc", "sektor:asc", "sehir:asc"]);
  var AD = { "ilk_gorulme:desc": "İlk görülme: yeniden eskiye", "ilk_gorulme:asc": "İlk görülme: eskiden yeniye", "alan_adi:asc": "Alan adı: A-Z", "alan_adi:desc": "Alan adı: Z-A", "altyapi:asc": "Altyapı", "sektor:asc": "Sektör", "sehir:asc": "Şehir" };
  durumYukle(); return [baslik("Mağazalar", "Ayrıntı için mağazaya tıklayın.", h("div", { "class": "yatay" }, secici("mag-sira", "Sırala", sirala.map(function (x) { return [x, AD[x] || x]; }), L.sirala, function (v) { L.sirala = v; L.sayfa = 1; L.yuk = ""; ciz(); }), h("a", { "class": "btn", href: "#/disa-aktar", id: "csv-git" }, ikon("indir"), "CSV indir"), sayacChip(PN.durum && PN.durum.csv))),
    mnSerit(L.veri), suzgecBar("mag"), listeGovde("mag")];
}
function sonTespitListe(l) {
  var a = (Array.isArray(l) ? l : []).filter(function (m) { return m && typeof m.alan_adi === "string" && m.alan_adi; });
  if (!a.length) return h("div", { "class": "akis-bos", id: "tespit-bos" }, h("b", null, "Henüz tespit yok"), h("span", null, "Yeni mağaza tespit edildiğinde burada listelenir."));
  return h("ul", { "class": "akis" }, a.slice(0, 12).map(function (m) {
    var gt = goreliTarih(m.ilk_gorulme);
    return h("li", { onclick: function () { cekAc(m); } }, h("span", { "class": "avatar " + avatarRenk(m), "aria-hidden": "true" }, avatarHarf(m.alan_adi)),
      h("div", { style: "min-width:0" }, h("button", { "class": "baglanti-dugme mono", type: "button", "data-ac": m.alan_adi, "aria-label": m.alan_adi + " ayrıntısını aç", onclick: function (e) { durdur(e); cekAc(m); } }, m.alan_adi),
        h("div", { "class": "muted alt-satir" }, [m.altyapi, sektorAd(m.sektor), m.sehir].filter(Boolean).join(" · "))),
      h("span", { "class": "muted", title: m.ilk_gorulme ? MR.trTarih(m.ilk_gorulme) : null }, gt || "—"));
  }));
}
function ekranGenel() {
  durumYukle();
  var G = PN.gb;
  if (!G.yuk) { G.yuk = "yukleniyor"; API.panelGenel().then(function (d) { G.veri = d; G.yuk = "hazir"; ciz(); }, function (e) { panelHata(e, G); }); }
  if (G.yuk === "yukleniyor" || !G.yuk) return [baslik("Genel Bakış"), iskeletGenel()];
  if (G.yuk === "hata") return [baslik("Genel Bakış"), h("div", { "class": "kart bos", role: "alert", id: "gb-hata" }, h("h2", null, "Genel bakış yüklenemedi"), h("p", null, G.hata, " Yeniden dene düğmesine basın."), h("button", { "class": "btn ana", type: "button", id: "yeniden", onclick: function () { G.yuk = ""; G.veri = null; ciz(); } }, "Yeniden dene"))];
  var d = G.veri, k = d.kpi || {}, seri = d.seri || [], adet = seri.map(function (x) { return x.adet; }), son7 = adet.slice(-7);
  var dag = d.dagilim || {}; SPARK_GUN = seri.map(function (x) { return x.gun; });
  function hb(a, alan) { var top = MR.topla(a.map(function (x) { return x.adet; })); return a.length ? hbListe(a.slice(0, 8).map(function (x) { return { ad: x.ad, et: alan === "sektor" ? sektorAd(x.ad) : x.ad, n: x.adet }; }), top, null, alan) : h("p", { "class": "muted" }, "Veri yok."); }
  return [baslik("Genel Bakış", "Radarın son durumu.", h("button", { "class": "btn", type: "button", id: "gb-yenile", onclick: function () { G.yuk = ""; G.veri = null; ciz(); } }, "Yenile")), rehberKart(), mnSerit(d),
    h("div", { "class": "kpi-izgara kpi6" }, kpiKart("Bugün yeni mağaza", k.bugun_yeni, null, "", son7), kpiKart("Bu hafta (7 gün)", k.son7_yeni, MR.degisimHaftalik(k.son7_yeni, k.onceki7_yeni), "%", son7), kpiKart("Son 30 gün", k.son30_yeni, null, "", adet.length > 1 ? adet : [0, 0]), kpiKart("Doğrulanmış mağaza", k.toplam_magaza != null ? Number(k.toplam_magaza).toLocaleString("tr-TR") : null, null, "", son7, d.veri_zamani ? "güncelleme " + trZaman(d.veri_zamani).replace(/^(\d{2}\.\d{2})\.\d{4}/, "$1") : ""), kpiKart("E-posta veya telefonu olan", k.kurumsal_iletisimli != null ? Number(k.kurumsal_iletisimli).toLocaleString("tr-TR") : null, null, "", son7), kpiKart("E-postası olan", k.kurumsal_eposta_magaza != null ? Number(k.kurumsal_eposta_magaza).toLocaleString("tr-TR") : null, null, "", son7)),
    h("div", { "class": "izgara2" }, h("section", { "class": "kart" }, kartBas("Son 30 günde yeni mağaza"), seri.length ? barGrafik(adet, seri.map(function (x) { return etiketTr(x.gun); }), "Son 30 gün", seri.map(function (x) { return x.gun; })) : h("p", { "class": "muted" }, "Veri yok."), h("p", { "class": "muted", style: "font-size:13px" }, "Toplam " + MR.topla(adet) + " mağaza")),
      h("section", { "class": "kart" }, kartBas("Altyapı dağılımı (son 30 günde yeni)"), hb(dag.altyapi || [], "altyapi"))),
    h("div", { "class": "izgara2e" }, h("section", { "class": "kart" }, kartBas("Sektör dağılımı (son 30 günde yeni)"), hb(dag.sektor || [], "sektor")), h("section", { "class": "kart" }, kartBas("Şehir dağılımı (son 30 günde yeni)"), hb(dag.sehir || [], "sehir"))),
    h("section", { "class": "kart yigin", id: "son-tespitler" }, kartBas("Son tespitler"), sonTespitListe(d.son_tespitler)),
    veriZamanNot(d.veri_zamani)];
}
function ekranYakinda(ad, aciklama) { return [baslik(ad, aciklama), h("section", { "class": "kart bos", id: "yakinda" }, h("h2", null, ad + " yakında"), h("p", null, "Bu bölüm ilk sürümde yok. Hazır olduğunda burada açılacak."), h("a", { "class": "btn ana", href: "#/magazalar" }, "Mağazalara git"))]; }
function ekranMcp() { return ekranYakinda("MCP / Yapay zekâ", "Radar verisine yapay zekâ uygulamalarından bağlanma."); }
/* Dışa aktar (CSV) */
function csvKaydet(metin, ad) {
  try { var m = metin.charCodeAt(0) === 0xFEFF ? metin : "﻿" + metin, b = new g.Blob([m], { type: "text/csv;charset=utf-8" }), u = g.URL.createObjectURL(b), a = h("a", { href: u, download: ad });
    doc.body.appendChild(a); if (a.click) a.click(); doc.body.removeChild(a); g.setTimeout(function () { g.URL.revokeObjectURL(u); }, 4000); return true; } catch (e) { return false; }
}
function csvBilgiYukle() {
  var C = PN.csv; if (C.istendi === "1") return; C.istendi = "1"; C.yuk = "yukleniyor";
  API.csvBilgi(sorgu(C, {})).then(function (b) { C.bilgi = b; C.yuk = "hazir"; ciz(); }, function (e) { if (e && (e.durum === 401 || (e.durum === 403 && e.hata === "uyelik_gerekli"))) { panelHata(e, C); return; } C.yuk = "hata"; C.hata = (e && e.mesaj) || "Satır sayısı alınamadı."; ciz(); });
}
function csvIndirTikla() {
  var C = PN.csv; if (C.yuk === "indiriliyor") return; C.yuk = "indiriliyor"; C.son = ""; C.hata = ""; ciz();
  API.csvIndir(sorgu(C, {})).then(function (t) { var ay = C.bilgi && C.bilgi.ay ? C.bilgi.ay : "";
    var ok = csvKaydet(t, "magaza-radari" + (ay ? "-" + ay : "") + ".csv"), bs = API.csvBaslik ? API.csvBaslik() : null; C.yuk = "hazir"; C.sonPlan = false;
      if (!ok) C.son = "Dosya oluşturulamadı. Süzgeci daraltıp yeniden deneyin.";
      else if (bs && bs.doldu) { C.son = (bs.indirilen != null ? bs.indirilen.toLocaleString("tr-TR") : "Seçilen") + " mağaza indirildi, hakkınız doldu."; C.sonPlan = true; bildir(C.son); }
      else { C.son = "CSV indirildi" + (bs && bs.indirilen != null ? " (" + bs.indirilen.toLocaleString("tr-TR") + " mağaza)." : "."); bildir("CSV indirildi."); }
      C.istendi = ""; C.bilgi = null; durumYenile(); benYenile(function () { ciz(); }); ciz(); },
    function (e) { if (e && e.hata === "hak_doldu") { C.yuk = "hazir"; C.hata = ""; C.son = "Bu ayki indirme hakkınız doldu."; C.sonPlan = true; bildir(C.son); benYenile(function () { ciz(); }); ciz(); return; } if (e && e.hata === "csv_limit") { C.yuk = "hazir"; C.hata = (e.mesaj || "Aylık indirme limitini aşıyor.") + " Süzgeci daraltın."; ciz(); return; } panelHata(e, C); });
}
function durumYenile() { PN.durumIstendi = false; durumYukle(); }
function sayacOzet(d) { return MR.indirmeOzet(T.ben, d); }
var AY_AD = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
function ayAdi(ay) { var m = /^(\d{4})-(\d{2})$/.exec(String(ay || "")); return m && +m[2] >= 1 && +m[2] <= 12 ? AY_AD[+m[2] - 1] + " " + m[1] : String(ay || ""); }
function sayacChip(d) {
  var o = sayacOzet(d); if (!o) return d && d.limit != null ? h("span", { "class": "muted" }, "Plan limiti: ayda " + MR.limitMetni(d.limit) + " satır") : null;
  return h("span", { "class": "chip sayac" + (o.durum ? " " + o.durum : ""), id: "indirme-sayac", title: o.ayBitis ? "Sayaç " + MR.trTarih(o.ayBitis.slice(0, 10)) + " tarihinde sıfırlanır" : null }, MR.indirmeMetni(o));
}
function sayacUyari() {
  var o = sayacOzet(PN.durum && PN.durum.csv); if (!o || !o.durum || PN.csv.sonPlan) return null;
  return h("div", { "class": "bant " + (o.durum === "doldu" ? "hata" : "bilgi"), role: "status", id: "indirme-uyari" },
    o.durum === "doldu" ? "Bu ayki indirme hakkınız doldu. Hakkınız yenilenince devam edebilir ya da planınızı yükseltebilirsiniz. " : "Aylık indirme hakkınızın %80'ine yaklaştınız. ", h("a", { href: "#/plan", id: "indirme-plan" }, "Plan sayfası"));
}
function rehberGoster() { return T.ben && MR.uyeOzet(T.ben).erisim && !T.rehberKapali && DEPO.al("mr.rehber.v1", false) !== true; }
function rehberKapat() { T.rehberKapali = true; DEPO.yaz("mr.rehber.v1", true); ciz(); }
function rehberKart() {
  if (!rehberGoster()) return null;
  return h("section", { "class": "kart yigin rehber", id: "rehber", "aria-labelledby": "rehber-baslik" },
    h("div", { "class": "yatay", style: "justify-content:space-between;align-items:flex-start" }, h("h2", { id: "rehber-baslik" }, "Üç adımda başlayın"),
      h("button", { "class": "ikon-btn", type: "button", id: "rehber-kapat", "aria-label": "Rehberi kapat", onclick: rehberKapat }, ikon("kapat"))),
    h("ol", { "class": "adimlar" },
      h("li", null, h("a", { href: "#/magazalar", id: "rehber-1" }, "Mağazalar"), " sayfasında mağazaları görün."),
      h("li", null, "Altyapı, sektör, şehir ve tarihe göre süzün."),
      h("li", null, h("a", { href: "#/disa-aktar", id: "rehber-3" }, "Dışa Aktar"), " sayfasından CSV indirin.")),
    h("div", { "class": "yatay" }, h("button", { "class": "btn kucuk", type: "button", id: "rehber-tamam", onclick: rehberKapat }, "Anladım, kapat")));
}
function ekranDisaAktar() {
  filtreYukle(); durumYukle(); var C = PN.csv;
  if (C.istendi !== "1" && C.yuk !== "hata") g.setTimeout(csvBilgiYukle, 0);
  var b = C.bilgi, d = PN.durum && PN.durum.csv;
  var ozet = b ? h("div", { "class": "ozet-kutu", id: "csv-ozet" }, h("b", null, b.satir.toLocaleString("tr-TR") + " satır indirilecek"), h("div", { "class": "muted", id: "csv-hak" }, (b.limit == null || b.kalan == null) ? "Bu ay indirme sınırı yok (" + ayAdi(b.ay) + ")." : "Kalan hakkınız: " + b.kalan.toLocaleString("tr-TR") + " satır (" + ayAdi(b.ay) + ")."), !b.indirilebilir && b.satir > 0 ? h("div", { "class": "muted", id: "csv-uyari" }, "Bu seçim kalan hakkınızı aşıyor. Süzgeci daraltın.") : null) : (C.yuk === "hata" ? h("div", { "class": "bant hata", role: "alert", id: "csv-hata" }, C.hata, " ", h("button", { "class": "btn kucuk", type: "button", onclick: function () { C.istendi = ""; C.yuk = ""; ciz(); } }, "Yeniden dene")) : iskeletler(1));
  return [baslik("Dışa aktar", "Süzgeçlediğiniz mağazaları CSV olarak indirin; Excel'de açılır."), kvkkBant(),
    (d && d.limit != null && d.kalan != null) ? h("div", { "class": "bant bilgi", role: "note", id: "csv-hak-not" }, "İndirilen her satır aylık hakkınızdan düşer.") : (d && d.limit == null ? h("div", { "class": "bant bilgi", role: "note", id: "csv-hak-not" }, "Bu ay indirme sınırı yok.") : null),
    mnSerit(b), suzgecBar("csv"), ozet,
    C.hata && C.yuk !== "hata" ? h("div", { "class": "bant hata", role: "alert", id: "csv-hata" }, C.hata) : null,
    sayacUyari(),
    C.son ? h("div", { "class": "bant", role: "status", id: "csv-son" }, C.son, C.sonPlan ? [" ", h("a", { href: "#/plan", id: "csv-son-plan" }, "Plan sayfası")] : null) : null,
    h("div", { "class": "yatay" }, h("button", { "class": "btn ana", type: "button", id: "csv-indir", disabled: (!b || !b.indirilebilir || C.yuk === "indiriliyor") ? true : null, "aria-busy": C.yuk === "indiriliyor" ? "true" : null, onclick: csvIndirTikla }, C.yuk === "indiriliyor" ? "İndiriliyor…" : "CSV indir"), sayacChip(d))];
}
/* Çekmece: mağaza ayrıntısı (liste satırından) */
function cekAc(m) { T.cekmece = m.alan_adi; T.cekM = m; T.kul = false; cekCiz(); ustCiz(); var b = doc.getElementById("cek-kapat"); if (b && b.focus) b.focus(); }
function hareketVar() { try { return typeof g.requestAnimationFrame === "function" && !(g.matchMedia && g.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; } }
/* Sayaç: ilk gösterimde 0'dan sayar; son değer her zaman DOM'da yazılıdır (hareket kapalıysa sayma yok). */
function sayacBaslat() {
  var veri = PN && PN.gb && PN.gb.veri; if (!veri || T.sayacVeri === veri || !hareketVar() || !ANA || !ANA.querySelectorAll) return;
  var l = ANA.querySelectorAll(".sayi[data-n]"); if (!l.length) return; T.sayacVeri = veri;
  var bas = Date.now(), SURE = 800;
  for (var i = 0; i < l.length; i++) (function (el) {
    var n = Number(el.getAttribute("data-n")), son = el.textContent; if (!isFinite(n) || n <= 0) return;
    function adim() { var t = Math.min(1, (Date.now() - bas) / SURE), e = 1 - Math.pow(1 - t, 3); if (!el.isConnected && el.isConnected !== undefined) return; el.textContent = t >= 1 ? son : Math.round(n * e).toLocaleString("tr-TR"); if (t < 1) g.requestAnimationFrame(adim); }
    el.textContent = "0"; g.requestAnimationFrame(adim);
  })(l[i]);
}
function cekKapat(rotaDegisti) {
  var a = T.cekmece; T.cekmece = ""; T.cekM = null;
  var el = doc.getElementById("cekmece");
  if (rotaDegisti !== true && el && hareketVar()) { el.className += " kapaniyor"; var ort = el.previousSibling; if (ort && ort.className) ort.className += " kapaniyor"; g.setTimeout(function () { if (!T.cekmece) koy(CEK); }, 210); } else cekCiz();
  /* Odak, çekmeceyi açan satıra döner (rota değişiminde değil: yeni sayfanın kendi odağı kalır). */
  if (rotaDegisti !== true && a && ANA && ANA.querySelectorAll) { var l = ANA.querySelectorAll("[data-alan]"); for (var i = 0; i < l.length; i++) if (l[i].getAttribute("data-alan") === a) { if (l[i].focus) l[i].focus(); break; } }
}
function kopyaDugme(metin, ad) {
  return h("button", { "class": "ikon-btn kopya-btn", type: "button", "aria-label": ad + " değerini kopyala", title: "Kopyala", onclick: function (e) {
    if (e && e.stopPropagation) e.stopPropagation();
    var nav = g.navigator; if (!nav || !nav.clipboard || !nav.clipboard.writeText) { bildir("Kopyalanamadı"); return; }
    nav.clipboard.writeText(String(metin)).then(function () { bildir("Kopyalandı"); }, function () { bildir("Kopyalanamadı"); });
  } }, ikon("kopya"));
}
function httpsMi(u) { return typeof u === "string" && /^https:\/\//i.test(u); }
function cekCiz() {
  var m = T.cekM; if (!T.cekmece || !m) { koy(CEK); return; }
  var kur = {}; (m.kurumsal_kanallar || []).forEach(function (k) { (kur[k.tur] = kur[k.tur] || []).push(k); });
  var turler = (m.kanal_turleri || []).filter(function (x) { return x !== "adres"; });
  var kanal = turler.length ? turler.map(function (t) {
    var v = kur[t];
    return h("div", { "class": "kanal-satir" }, h("b", null, MR.KANALLAR[t] || t), v ? v.map(function (k) { return h("div", { "class": "deger-satir" }, h("div", { "class": "mono", "data-deger": "1" }, k.deger), kopyaDugme(k.deger, MR.KANALLAR[t] || t)); }) : h("div", { "class": "muted", "data-gizli": "1" }, MR.gizliNot(MR.gizliAltTur(m, t), t)));
  }) : h("p", { "class": "muted" }, "İletişim kanalı tespit edilmedi.");
  koy(CEK, h("div", { "class": "ort", onclick: cekKapat }),
    h("aside", { "class": "cekmece", id: "cekmece", role: "dialog", "aria-modal": "true", "aria-labelledby": "cek-baslik" },
      h("div", { "class": "cek-ust" }, h("div", { style: "flex:1;min-width:0" }, h("h2", { id: "cek-baslik", "class": "mono", style: "overflow-wrap:anywhere" }, m.alan_adi), MR.iletisimEtiketi(m) ? h("div", { "class": "yatay", style: "margin-top:6px" }, h("span", { "class": "chip kurumsal" }, MR.iletisimEtiketi(m))) : null),
        h("button", { "class": "ikon-btn", type: "button", id: "cek-kapat", "aria-label": "Ayrıntıyı kapat", onclick: cekKapat }, ikon("kapat"))),
      h("div", { "class": "cek-ic" },
        h("dl", { "class": "ozet" }, h("dt", null, "Altyapı"), h("dd", null, m.altyapi || "—"), h("dt", null, "Sektör"), h("dd", null, sektorAd(m.sektor) || "—"), h("dt", null, "Şehir"), h("dd", null, m.sehir || "—"), h("dt", null, "İlk görülme"), h("dd", { "class": "mono" }, MR.trTarih(m.ilk_gorulme))),
        siteUrl(m.alan_adi) ? h("div", { "class": "yatay" }, h("a", { "class": "btn", href: siteUrl(m.alan_adi), target: "_blank", rel: "noopener noreferrer", id: "cek-site" }, "Siteyi aç")) : null,
        (m.etiketler && m.etiketler.length) ? h("div", { "class": "yatay" }, m.etiketler.slice(0, 12).map(function (e) { return h("span", { "class": "chip" }, e); })) : null,
        h("section", { "class": "kart yigin", id: "cek-iletisim" }, h("h3", null, "İletişim"), kanal,
          httpsMi(m.iletisim_sayfasi_url) ? h("a", { "class": "btn", href: m.iletisim_sayfasi_url, target: "_blank", rel: "noopener noreferrer", id: "cek-sayfa" }, "İletişim sayfasını aç") : null),
        (Array.isArray(m.gizli_kanallar) && m.gizli_kanallar.some(function (x) { return x && x.tur !== "adres"; })) ? h("div", { "class": "bant bilgi kvkk" }, MR.KVKK) : null)));
  var cl = doc.getElementById("cek-kapat"); if (cl && cl.focus) cl.focus();
}
/* Ayarlar */
var AYAR_SEKMELER = [["hesap", "Hesap"], ["paket", "Paket kullanımı"], ["eposta", "E-posta"]];
function ayarHesap() {
  var hata = h("div", { "class": "bant hata", role: "alert", id: "hesap-hata", style: "display:none" });
  var giris = h("input", { type: "text", id: "hesap-ad", value: S.hesapAd, maxlength: "40", autocomplete: "off" });
  function kaydetAd() {
    var v = String(giris.value || "").trim();
    if (!v) { hata.textContent = "Ad soyad boş bırakılamaz."; hata.style.display = ""; return; }
    hata.textContent = ""; hata.style.display = "none"; S.hesapAd = v.slice(0, 40); kaydet(); bildir("Profil kaydedildi (yalnız bu tarayıcıda)"); yanCiz(); ustCiz();
  }
  return [h("section", { "class": "kart yigin" }, kartB("Profil"),
      h("div", { "class": "formgrid" }, h("label", { "class": "alan", "for": "hesap-ad" }, "Ad soyad", giris), h("label", { "class": "alan", "for": "hesap-eposta" }, "E-posta", h("input", { type: "text", id: "hesap-eposta", value: epostaDeger(), disabled: true }))),
      hata, h("div", null, h("button", { "class": "btn ana", type: "button", id: "hesap-kaydet", onclick: kaydetAd }, "Kaydet"))),
    sifreDegistirKart(), hesapSilKart(),
    h("div", { "class": "izgara2e" }, h("section", { "class": "kart yatay", style: "justify-content:space-between" }, h("div", null, h("h3", null, "Tema"), h("span", { "class": "muted" }, "Şu an: " + TEMA_AD[S.tema])), h("button", { "class": "btn", type: "button", id: "tema-ayar", onclick: temaDegis }, ikon("ay"), "Temayı değiştir")),
      h("section", { "class": "kart yatay", style: "justify-content:space-between" }, h("div", null, h("h3", null, "Kayıtlı durum"), h("span", { "class": "muted" }, "Görünüm tercihleri (tema, menü, profil adı) bu tarayıcıda durur.")), h("button", { "class": "btn tehlike", type: "button", id: "sifirla", onclick: function () { DEPO.sil(ANAHTAR); S = MR.durumTemizle(null); temaUygula(); kabukDurum(); bildir("Tercihler silindi"); yanCiz(); ustCiz(); ciz(); } }, ikon("sil"), "Tercihleri sil")))];
}
function ayarPaket() {
  durumYukle(); var d = PN.durum && PN.durum.csv, p = paket();
  return [h("section", { "class": "kart yigin" }, kartBas("Kullanım: " + p.ad, h("span", { "class": "muted" }, "Bu ay")),
      d ? h("div", null, h("div", { "class": "yatay", style: "justify-content:space-between" }, h("span", null, "İndirilen mağaza satırı"), h("span", { "class": "muted mono" }, Number(d.kullanilan || 0).toLocaleString("tr-TR") + " / " + MR.limitMetni(d.limit))), h("div", { "class": "cubuk", role: "img", "aria-label": "İndirme: " + d.kullanilan + " / " + MR.limitMetni(d.limit) }, h("i", { style: "width:" + (d.limit == null ? 0 : Math.min(100, Math.round(d.kullanilan / Math.max(1, d.limit) * 100))) + "%" }))) : h("p", { "class": "muted" }, "Kullanım bilgisi yükleniyor.")),
    h("section", { "class": "kart yatay", style: "justify-content:space-between" }, h("div", null, h("h3", null, "Üyelik ve ödeme"), h("span", { "class": "muted" }, "Plan, bitiş tarihi ve ödeme bağlantısı Üyelik sayfasında.")), h("a", { "class": "btn ana", href: "#/hesap", id: "uyelige-git" }, "Üyeliğe git"))];
}
function ayarEposta() {
  filtreYukle();
  var A = PN.ayar;
  if (!PN.ayarYuk) { PN.ayarYuk = "yukleniyor"; API.panelAyar().then(function (d) { PN.ayar = { sabah_eposta: !!d.acik, filtre: { altyapi: str2((d.filtre || {}).altyapi), sektor: str2((d.filtre || {}).sektor), sehir: str2((d.filtre || {}).sehir) }, durum: "" }; PN.ayarYuk = "hazir"; ciz(); }, function (e) { PN.ayarYuk = "hata"; PN.ayarHata = (e && e.mesaj) || "Ayar alınamadı."; ciz(); }); }
  if (PN.ayarYuk === "yukleniyor" || !PN.ayarYuk) return iskeletler(2);
  if (PN.ayarYuk === "hata") return h("div", { "class": "bant hata", role: "alert", id: "ayar-hata" }, PN.ayarHata, " ", h("button", { "class": "btn kucuk", type: "button", onclick: function () { PN.ayarYuk = ""; ciz(); } }, "Yeniden dene"));
  var F = PN.filtre || { altyapi: [], sektor: [], sehir: [] };
  function sec(a) { return a.map(function (x) { return [x.ad, x.ad + " (" + x.adet.toLocaleString("tr-TR") + ")"]; }); }
  function kaydetAyar() { A.durum = "kaydediliyor"; ciz(); API.panelAyarKaydet({ acik: A.sabah_eposta, filtre: A.filtre }).then(function () { A.durum = "kaydedildi"; ciz(); }, function (e) { A.durum = "hata:" + ((e && e.mesaj) || "Kaydedilemedi."); ciz(); }); }
  return [h("section", { "class": "kart yigin", id: "sabah-kart" }, kartBas("Sabah e-postası", T.ben && T.ben.eposta_acik === false ? h("span", { "class": "chip", id: "sabah-yakinda" }, "Yakında") : null),
      seceneksatir("Sabah e-postası", T.ben && T.ben.eposta_acik === false ? "Müşteri e-postaları şu an kapalı; bu seçenek açıldığında buradan yönetebilirsiniz. Yeni mağazaları panelde görürsünüz." : "Önceki gün ilk kez görülen mağazalar e-postanıza gönderilir (en fazla 50 satır); istediğiniz zaman kapatabilirsiniz. Açık olduğunda gönderilir.", anahtarDugme("sabah-ac", A.sabah_eposta, function (v) { A.sabah_eposta = v; A.durum = ""; ciz(); }, "Sabah e-postası", T.ben && T.ben.eposta_acik === false)),
      h("p", { "class": "muted" }, "İsterseniz e-postayı süzgeçleyin; boş bırakılan alan süzgeç uygulamaz."),
      h("div", { "class": "formgrid" }, secici("sabah-altyapi", "Altyapı", sec(F.altyapi), A.filtre.altyapi, function (v) { A.filtre.altyapi = v; A.durum = ""; }, "Tümü"), secici("sabah-sektor", "Sektör", secSek(F.sektor), A.filtre.sektor, function (v) { A.filtre.sektor = v; A.durum = ""; }, "Tümü"), secici("sabah-sehir", "Şehir", sec(F.sehir), A.filtre.sehir, function (v) { A.filtre.sehir = v; A.durum = ""; }, "Tümü")),
      A.durum.indexOf("hata:") === 0 ? h("div", { "class": "bant hata", role: "alert", id: "ayar-hata" }, A.durum.slice(5)) : null,
      A.durum === "kaydedildi" ? h("div", { "class": "bant", role: "status", id: "ayar-ok" }, "Ayarınız kaydedildi.") : null,
      h("div", { "class": "yatay" }, h("button", { "class": "btn ana", type: "button", id: "sabah-kaydet", disabled: A.durum === "kaydediliyor" ? true : null, onclick: kaydetAyar }, A.durum === "kaydediliyor" ? "Kaydediliyor…" : "Kaydet")),
      h("p", { "class": "muted", style: "font-size:13px" }, "E-postada yalnız mağaza adı, alan adı ve panel bağlantısı yer alır; yanında kişi adı ya da unvanı yazılı iletişim değerleri yer almaz."))];
}
function str2(x) { return typeof x === "string" ? x : ""; }
function ekranAyarlar(sek) {
  var bilinen = AYAR_SEKMELER.some(function (x) { return x[0] === sek; }); if (!bilinen) sek = "hesap";
  var govde = sek === "paket" ? ayarPaket() : sek === "eposta" ? ayarEposta() : ayarHesap();
  return [baslik("Ayarlar", "Hesap, paket kullanımı ve e-posta tercihleri."),
    DEPO.kalici() ? null : h("div", { "class": "bant hata", role: "alert" }, "Tarayıcı kaydı kullanılamıyor. Görünüm tercihleri yalnız bu oturum boyunca durur."),
    h("nav", { "class": "sekmeler", "aria-label": "Ayar bölümleri" }, AYAR_SEKMELER.map(function (a) { return h("a", { href: "#/ayarlar/" + a[0], "data-sekme": a[0], "aria-current": a[0] === sek ? "page" : null }, a[1]); })),
    govde];
}

function kopyala(metin, ad) {
  function yedek() { bildir("Kopyalanamadı. Metni elle seçip kopyalayın"); }
  try { if (g.navigator && g.navigator.clipboard && g.navigator.clipboard.writeText) { g.navigator.clipboard.writeText(metin).then(function () { bildir(ad + " kopyalandı"); }, yedek); return; } } catch (e) { /* aşağıda yedek */ }
  yedek();
}
function kopyaDugme(metin, ad, etiket, id, tam) { return h("button", { "class": "btn kucuk", type: "button", id: id || null, "aria-label": tam || (ad + " kopyala"), onclick: function () { kopyala(metin, ad); } }, ikon("kopya"), etiket || "Kopyala"); }
function yakindaChip() { return h("span", { "class": "chip uyari" }, "Yakında"); }
function kartB(b, sag) { return h("h2", null, h("span", null, b), sag || null); }
function anahtarDugme(id, acik, degis, etiket, kapali) { return h("button", { "class": "anahtar", type: "button", role: "switch", id: id, disabled: kapali ? true : null, "aria-checked": String(acik), "aria-label": etiket, onclick: function () { degis(!acik); } }); }
function seceneksatir(ad, acik, dugme) { return h("div", { "class": "anahtarlik" }, h("div", null, h("b", null, ad), acik ? h("div", { "class": "muted", style: "font-size:13.5px" }, acik) : null), dugme); }
function sonKullanimMetni(s) { return s ? MR.trTarih(s.slice(0, 10)) + " " + s.slice(11) : "Henüz kullanılmadı"; }

/* ---- MCP / Yapay zekâ ---- */
/* ================= Üyelik: giriş, plan, üyelik durumu, yönetici ================= */
var API = MR.apiGercek(function (u, o) { return g.fetch(u, o); });
function epostaDeger() { return T.ben ? T.ben.eposta : ""; }
function bekleNot(e) { var sn = e && e.tekrar_sn; if (!sn) return ""; return sn >= 90 ? " Yaklaşık " + Math.ceil(sn / 60) + " dakika sonra yeniden deneyin." : " " + sn + " saniye sonra yeniden deneyin."; }
function tl(n) { return Number(n).toLocaleString("tr-TR") + " TL"; }
function oturumYukle() {
  API.yasal().then(function (y) { T.yasal = y; }, function () {});
  API.ben().then(function (b) { T.ben = b; T.benYuk = "hazir"; kaynakTemizle(); ciz(); }, function () { T.ben = null; T.benYuk = "hazir"; ciz(); });
}
function benYenile(sonra) { return API.ben().then(function (b) { T.ben = b; if (sonra) sonra(b); }, function () { T.ben = null; if (sonra) sonra(null); }); }
function varsayilanSayfa() { var b = T.ben, o = MR.uyeOzet(b), v = b && b.varsayilan_sayfa ? b.varsayilan_sayfa : (o.erisim ? "panel" : "uyelik"); return v === "panel" && o.erisim ? "" : "hesap"; }
function rotaIzni(r0) {
  var acik = r0 === "giris" || r0 === "kayit" || r0 === "sifremi-unuttum" || r0 === "sifre-sifirla" || r0 === "sifre-belirle";
  if (!T.ben) return acik ? null : "giris";
  var o = MR.uyeOzet(T.ben);
  if (r0 === "sifre-sifirla" || r0 === "sifre-belirle") return null;
  if (r0 === "giris" || r0 === "kayit" || r0 === "sifremi-unuttum") return varsayilanSayfa();
  if (r0 === "odeme") return o.erisim || (T.ben && T.ben.rol === "yonetici") ? varsayilanSayfa() : null;
  if (r0 === "plan" || r0 === "hesap") return null;
  if (r0 === "yonetici") return yoneticiMi() ? null : "hesap";
  if (r0 === "geri-bildirim") return null;
  if (r0 === "geri-bildirimler") return yoneticiMi() ? null : "geri-bildirim";
  if (r0 === "kaynaklar") return yoneticiMi() ? null : "hesap";
  return o.erisim ? null : "hesap";
}
function girisSonrasi() {
  T.panelGecis = true; girisSifirla(); var b = T.ben, o = MR.uyeOzet(b); if (o.erisim) secPlanTemizle();
  if (b && !o.erisim && b.rol !== "yonetici") {
    /* Ödeme sayfasına otomatik gidilmez: Plan sayfası açılır, Shopier yalnız paket düğmesine tıklanınca açılır. */
    if (secPlan() || (!b.plan && b.durum === "odeme_bekliyor")) { git("plan"); ciz(); return; }
  }
  git(varsayilanSayfa()); ciz();
}
function cikisYap() { T.kul = false; API.cikis().then(function () { T.ben = null; girisSifirla(); T.sd = null; T.hs = null; bildir("Çıkış yapıldı"); git("giris"); ciz(); }); }
function taslakEtiket() { return h("span", { "class": "chip uyari" }, "Taslak metin"); }

/* ---- Giriş / kayıt / şifre (e-posta + şifre) ---- */
var GIRIS0 = function () { return { mod: "giris", e: "", k: false, s: false, hatirla: true, durum: "form", hata: "", kodu: "", ac: "", gonderilen: "" }; };
function girisSifirla() { T.giris = GIRIS0(); T.sf = null; }
function temaDugme() { return h("button", { "class": "ikon-btn giris-tema", type: "button", id: "giris-tema", "aria-label": "Tema: " + TEMA_AD[S.tema] + ". Değiştirmek için basın", onclick: function () { temaDegis(); ciz(); } }, ikon("ay")); }
function logoImg() { return sv("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" }, sv("path", { d: "M15.25 3.75H5.25A1.5 1.5 0 0 0 3.75 5.25V18.75A1.5 1.5 0 0 0 5.25 20.25H18.75A1.5 1.5 0 0 0 20.25 18.75V8.75" }), sv("circle", { cx: "20.25", cy: "3.75", r: "1.5", "class": "nokta" })); }
function markaSatir() { return h("div", { "class": "giris-marka" }, h("span", { "class": "logo", "aria-hidden": "true" }, logoImg()), h("b", null, "Mağaza Radarı")); }
function radarIll() {
  var svg = sv("svg", { viewBox: "0 0 320 320", "aria-hidden": "true", focusable: "false", fill: "none" });
  [144, 108, 72, 36].forEach(function (r) { svg.appendChild(sv("circle", { "class": "halka", cx: "160", cy: "160", r: String(r) })); });
  svg.appendChild(sv("line", { "class": "eksen", x1: "16", y1: "160", x2: "304", y2: "160" })); svg.appendChild(sv("line", { "class": "eksen", x1: "160", y1: "16", x2: "160", y2: "304" }));
  svg.appendChild(sv("line", { "class": "sup", x1: "160", y1: "160", x2: "262", y2: "58" }));
  svg.appendChild(sv("circle", { "class": "mer", cx: "160", cy: "160", r: "4" }));
  svg.appendChild(sv("circle", { "class": "mer", cx: "218", cy: "102", r: "4" })); svg.appendChild(sv("circle", { "class": "hale", cx: "218", cy: "102", r: "9" }));
  svg.appendChild(sv("circle", { "class": "mer", cx: "114", cy: "96", r: "3" })); svg.appendChild(sv("circle", { "class": "gri", cx: "228", cy: "210", r: "3" })); svg.appendChild(sv("circle", { "class": "gri", cx: "98", cy: "216", r: "2.5" }));
  return h("div", { "class": "radar-ill", "aria-hidden": "true" }, svg);
}
function degerPanel() {
  return h("aside", { "class": "giris-deger", "aria-label": "Mağaza Radarı" }, radarIll(), h("p", { "class": "deger-baslik" }, "Yeni mağazalar radarınızda."));
}
function kartSarmal(baslikMetin, govde, anahtar) {
  var ilk = !T.girisGoruldu; T.girisGoruldu = true;
  var fa = !!gecisAktif();
  return h("div", { "class": "giris-kap" }, temaDugme(), h("div", { "class": "giris-duzen" + (ilk ? " giren" : "") }, degerPanel(), h("section", { "class": "giris-kart", id: "giris-kart", "aria-labelledby": "giris-baslik" }, markaSatir(), anahtar || null, h("h1", { id: "giris-baslik", "class": anahtar ? "gorunmez" : null }, baslikMetin), h("div", { "class": "form-ic" + (fa ? " anim" : "") }, govde))));
}
function hataKutusu(id, metin) { return h("div", { "class": "bant hata", role: "alert", id: id, style: metin ? null : "display:none" }, metin || ""); }
function hataOdak(id) { var x = doc.getElementById(id); if (x && x.focus) { x.setAttribute("tabindex", "-1"); x.focus(); } }
/* Güç göstergesi: uzunluk istemcide, asıl kural (yaygın liste, e-posta/site adı) sunucuda denetlenir. "Yeterli" yalnız sunucu gecerli derse yazılır. */
function sifreGucAnlik(v) { var n = String(v || "").length; return n === 0 ? "" : n < 8 ? "Çok kısa: en az 8 karakter olmalı." : n > 128 ? "Çok uzun: en çok 128 karakter olmalı." : null; }
var SIFRE_IPUCU = "En az 8 karakter.";
function sifreGucSonuc(v, r) { return r && r.gecerli === true ? (String(v || "").length < 12 ? "Yeterli. Daha uzun bir şifre daha güvenlidir." : "Güçlü.") : ((r && r.mesaj) || "Bu şifre kabul edilmez."); }
/* Şifre alanı: değer yalnız DOM'da durur (duruma, depoya, günlüğe yazılmaz). Göster/gizle düğmesi tür değiştirir. */
function sifreAlan(id, etiket, otoTamam, ipucu, epostaId) {
  var giris = h("input", { type: "password", id: id, autocomplete: otoTamam, autocapitalize: "off", spellcheck: "false", minlength: "8", maxlength: "128" });
  var ipucuEl = ipucu ? h("span", { "class": "muted sifre-ipucu", id: id + "-ipucu", "aria-live": "polite" }, SIFRE_IPUCU) : null;
  var gecikme = null, sira = 0, VARS = SIFRE_IPUCU;
  if (ipucu) giris.addEventListener("input", function () {
    var v = giris.value, a = sifreGucAnlik(v); sira++; if (gecikme) { g.clearTimeout(gecikme); gecikme = null; }
    if (a !== null) { ipucuEl.textContent = a || VARS; ipucuEl.className = "muted sifre-ipucu" + (a ? " hata-metin" : ""); giris.removeAttribute("aria-invalid"); return; }
    ipucuEl.className = "muted sifre-ipucu";
    ipucuEl.textContent = "Kontrol ediliyor…"; var benim = sira, ep = epostaId ? (doc.getElementById(epostaId) || {}).value : "";
    gecikme = g.setTimeout(function () { gecikme = null; API.sifreKontrol(v, ep).then(function (r) { if (benim === sira) ipucuEl.textContent = sifreGucSonuc(v, r); }, function () { if (benim === sira) ipucuEl.textContent = "Şifre kuralı şimdi denetlenemedi; kaydederken sunucu denetler."; }); }, 400);
  });
  var capsEl = h("span", { "class": "caps-uyari", id: id + "-caps", role: "status", "aria-live": "polite" });
  function capsBak(e) { var ac = !!(e && e.getModifierState && e.getModifierState("CapsLock")); capsEl.textContent = ac ? "Caps Lock açık" : ""; }
  giris.addEventListener("keydown", capsBak); giris.addEventListener("keyup", capsBak); giris.addEventListener("blur", function () { capsEl.textContent = ""; });
  var gorunur = false;
  var dugme = h("button", { "class": "btn kucuk sifre-goster", type: "button", id: id + "-goster", "aria-pressed": "false", "aria-controls": id, onclick: function () { var ac = !gorunur; gorunur = ac; giris.type = ac ? "text" : "password"; dugme.textContent = ac ? "Gizle" : "Göster"; dugme.setAttribute("aria-pressed", String(ac)); } }, "Göster");
  return h("div", { "class": "alan" }, h("label", { "for": id }, etiket), h("div", { "class": "sifre-satir" }, giris, dugme), capsEl, ipucuEl);
}
function sifreDeger(id) { var x = doc.getElementById(id); return x ? String(x.value || "") : ""; }
var YASAL_URL = { kvkk_aydinlatma: "https://cizgifikrim.net/magaza-radari/gizlilik-kvkk/", kosullar: "https://cizgifikrim.net/magaza-radari/mesafeli-satis-sozlesmesi/" };
function onayKutusu(G, id, anahtar, metin, ac, yk) {
  var y = T.yasal && T.yasal[yk], url = y && httpsMi(y.url) ? y.url : YASAL_URL[yk];
  return h("div", { "class": "onay" }, h("label", { "class": "onay-satir", "for": id }, h("input", { type: "checkbox", id: id, checked: G[anahtar], onchange: function (e) { G[anahtar] = !!e.target.checked; } }), h("span", null, metin)),
    url ? h("a", { "class": "baglanti-dugme", href: url, target: "_blank", rel: "noopener noreferrer" }, "Metni göster")
      : [h("button", { "class": "baglanti-dugme", type: "button", "aria-expanded": String(G.ac === ac), "aria-controls": id + "-metin", onclick: function () { G.ac = G.ac === ac ? "" : ac; ciz(); } }, G.ac === ac ? "Metni gizle" : "Metni göster"),
        G.ac === ac ? h("div", { "class": "taslak-metin", id: id + "-metin" }, taslakEtiket(), h("p", { "class": "muted" }, y && y.metin ? y.metin : "Bu metin yayınlanmadan önce buraya eklenecek.")) : null]);
}
function sunucuHata(G, e, kayit) {
  var m = (e && e.mesaj) || "İstek tamamlanamadı.";
  if (e && e.durum === 429) m = "Çok fazla deneme; bir süre sonra tekrar deneyin." + bekleNot(e);
  else if (e && e.durum === 401 && !kayit) m = "E-posta veya şifre hatalı.";
  G.hata = m; G.kodu = (e && e.hata) || ""; G.durum = "form";
}
/* Kart yüksekliği yumuşak değişir (giriş/kayıt formu farklı boyda); yalnız görsel, tıklamayı/klavyeyi kilitlemez. */
function gecisAktif() { return T.gecis && Date.now() - T.gecis.t < 300 ? T.gecis : null; }
function kartYukGecis(onceki) {
  var k = doc.getElementById("giris-kart"); if (!onceki || !k || !k.style || !g.setTimeout) return;
  k.style.height = "auto"; var hedef = k.offsetHeight; if (!hedef || hedef === onceki) { k.style.height = ""; return; }
  k.style.height = onceki + "px"; void k.offsetHeight; k.className += " yuk-gecis"; k.style.height = hedef + "px";
  g.setTimeout(function () { var x = doc.getElementById("giris-kart"); if (x) { x.style.height = ""; x.className = String(x.className).replace(" yuk-gecis", ""); } }, 320);
}
function ekranGiris() {
  if (!T.giris) T.giris = GIRIS0();
  var G = T.giris, kayit = G.mod === "kayit", yuk = G.durum === "yukleniyor";
  function degistirMod(m) {
    return function () {
      var kt = doc.getElementById("giris-kart"), y = kt && kt.offsetHeight;
      T.gecis = { onceki: kayit ? "kayit" : "giris", y: y, t: Date.now() }; G.mod = m; G.hata = ""; G.kodu = ""; git(m); ciz();
    };
  }
  function gonder(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    if (yuk) return;
    var ep = doc.getElementById("giris-eposta"); if (ep) G.e = ep.value;
    var sf = sifreDeger("giris-sifre"); var hb = doc.getElementById("giris-hatirla"); if (hb) G.hatirla = !!hb.checked;
    if (kayit) {
      var sorun = [], sl = sf.length, ONAY_M = "Devam etmek için iki onayı da işaretleyin: KVKK aydınlatma metni ile satış ve abonelik koşulları.";
      if (sl < 8) sorun.push("Şifre en az 8 karakter olmalı."); else if (sl > 128) sorun.push("Şifre en çok 128 karakter olabilir.");
      if (!G.k || !G.s) sorun.push(sorun.length ? "KVKK aydınlatma metni ile satış ve abonelik koşulları onayları işaretlenmeli." : ONAY_M);
      var si0 = doc.getElementById("giris-sifre"), ip0 = doc.getElementById("giris-sifre-ipucu"), ep0 = doc.getElementById("giris-eposta"); if (ep0) ep0.removeAttribute("aria-invalid");
      if (si0) { if (sl < 8 || sl > 128) si0.setAttribute("aria-invalid", "true"); else si0.removeAttribute("aria-invalid"); }
      if (ip0) { ip0.className = "muted sifre-ipucu" + (sl < 8 || sl > 128 ? " hata-metin" : ""); }
      if (sorun.length) { var hk = doc.getElementById("giris-hata"); if (hk) { koy(hk, sorun.length === 1 ? sorun[0] : h("div", null, h("b", null, "Devam etmek için şunları düzeltin:"), h("ul", null, sorun.map(function (x) { return h("li", null, x); })))); hk.style.display = ""; } G.hata = ""; hataOdak("giris-hata"); return; }
    }
    G.hata = ""; G.kodu = ""; G.durum = "yukleniyor"; ciz();
    var istek = kayit ? API.kayit(G.e, sf, G.k, G.s, true, kaynakOku()) : API.giris(G.e, sf, G.hatirla);
    istek.then(function () { sf = ""; kaynakTemizle(); benYenile(function () { girisSonrasi(); }); }, function (e) { sunucuHata(G, e, kayit); ciz(); if (kayit) { var si = doc.getElementById("giris-sifre"); if (si) si.value = sf; } sf = ""; hataOdak("giris-hata"); });
  }
  var govde = h("form", { id: "giris-form", novalidate: true, onsubmit: gonder },
    h("label", { "class": "alan", "for": "giris-eposta" }, "E-posta", h("input", { type: "email", id: "giris-eposta", name: kayit ? "email" : "username", value: G.e, autocomplete: kayit ? "email" : "username", inputmode: "email", autocapitalize: "off", placeholder: "ornek@alanadi.com", "aria-describedby": G.hata ? "giris-hata" : null, "aria-invalid": G.hata ? "true" : null, oninput: function (e) { G.e = e.target.value; } })),
    sifreAlan("giris-sifre", "Şifre", kayit ? "new-password" : "current-password", kayit, "giris-eposta"),
    kayit ? [onayKutusu(G, "onay-kvkk", "k", "KVKK aydınlatma metnini okudum.", "kvkk", "kvkk_aydinlatma"), onayKutusu(G, "onay-kosul", "s", "Mesafeli satış ve abonelik koşullarını okudum, kabul ediyorum.", "kosul", "kosullar")]
      : h("div", { "class": "yatay", style: "justify-content:space-between" }, h("label", { "class": "onay-satir", "for": "giris-hatirla" }, h("input", { type: "checkbox", id: "giris-hatirla", checked: G.hatirla }), h("span", null, "Beni hatırla")), h("a", { href: "#/sifremi-unuttum", id: "unuttum-link" }, "Şifremi unuttum")),
    hataKutusu("giris-hata", G.hata),
    G.kodu === "eposta_kayitli" ? h("div", { "class": "yatay" }, h("button", { "class": "btn", type: "button", id: "kayitli-giris", onclick: degistirMod("giris") }, "Giriş yap"), h("a", { "class": "btn", href: "#/sifremi-unuttum", id: "kayitli-sifirla" }, "Şifremi unuttum")) : null,
    h("button", { "class": "btn ana genis", type: "submit", id: "giris-gonder", disabled: yuk ? true : null, "aria-busy": yuk ? "true" : null }, yuk ? (kayit ? "Hesap açılıyor…" : "Giriş yapılıyor…") : (kayit ? "Hesap oluştur" : "Giriş yap")),
    null);
  var simdi = kayit ? "kayit" : "giris", ga = gecisAktif(), onceki = ga ? ga.onceki : null;
  if (onceki && onceki !== simdi) g.setTimeout(function () { var a = doc.getElementById("mod-anahtar"); if (a) a.setAttribute("data-mod", simdi); }, 24);
  var anahtar = h("div", { "class": "mod-anahtar", id: "mod-anahtar", "data-mod": onceki || simdi, role: "group", "aria-label": "Giriş veya hesap oluşturma" },
    h("button", { type: "button", "aria-pressed": String(!kayit), id: kayit ? "mod-gecis" : "mod-giris", onclick: kayit ? degistirMod("giris") : null }, "Giriş yap"),
    h("button", { type: "button", "aria-pressed": String(kayit), id: kayit ? "mod-kayit" : "mod-gecis", onclick: kayit ? null : degistirMod("kayit") }, "Hesap oluştur"));
  return kartSarmal(kayit ? "Hesap oluştur" : "Giriş yap", govde, anahtar);
}
function ekranSifremiUnuttum() {
  var G = T.sf || (T.sf = { durum: "form", hata: "", e: "" });
  if (G.durum === "gonderildi") return kartSarmal("Bağlantı gönderildi", [h("p", { id: "unuttum-gonderildi", role: "status" }, "Bu e-posta kayıtlıysa sıfırlama bağlantısı gönderildi. Bağlantı 30 dakika geçerlidir; gelmezse istenmeyen klasörüne bakın."), h("a", { "class": "btn genis", href: "#/giris", id: "girise-don" }, "Girişe dön")]);
  var yuk = G.durum === "yukleniyor";
  function gonder(ev) {
    if (ev && ev.preventDefault) ev.preventDefault(); if (yuk) return;
    var ep = doc.getElementById("unuttum-eposta"); if (ep) G.e = ep.value; G.hata = ""; G.durum = "yukleniyor"; ciz();
    API.sifreIste(G.e).then(function () { G.durum = "gonderildi"; ciz(); }, function (e) { G.durum = "form"; G.hata = e.durum === 429 ? "Çok fazla istek; bir süre sonra tekrar deneyin." + bekleNot(e) : (e.mesaj || "İstek tamamlanamadı."); ciz(); hataOdak("unuttum-hata"); });
  }
  return kartSarmal("Şifremi unuttum", [h("p", { "class": "muted" }, "Sıfırlama bağlantısı e-postanıza gelir."),
    h("form", { id: "unuttum-form", novalidate: true, onsubmit: gonder }, h("label", { "class": "alan", "for": "unuttum-eposta" }, "E-posta", h("input", { type: "email", id: "unuttum-eposta", name: "username", value: G.e, autocomplete: "username", inputmode: "email", autocapitalize: "off", oninput: function (e) { G.e = e.target.value; } })),
      hataKutusu("unuttum-hata", G.hata), h("button", { "class": "btn ana genis", type: "submit", id: "unuttum-gonder", disabled: yuk ? true : null, "aria-busy": yuk ? "true" : null }, yuk ? "Gönderiliyor…" : "Sıfırlama bağlantısı gönder"),
      h("a", { href: "#/giris", id: "girise-don" }, "Girişe dön"))]);
}
function ekranSifreSifirla(token) {
  var G = T.sf || (T.sf = { durum: "form", hata: "", e: "" }), yuk = G.durum === "yukleniyor";
  function gonder(ev) {
    if (ev && ev.preventDefault) ev.preventDefault(); if (yuk) return;
    var sf = sifreDeger("yeni-sifre"); G.hata = ""; G.durum = "yukleniyor"; ciz();
    API.sifreOnayla(token, sf, true).then(function () { sf = ""; T.sf = null; benYenile(function () { bildir("Şifreniz yenilendi"); girisSonrasi(); }); }, function (e) { sf = ""; G.durum = "form"; G.hata = e.mesaj || "İstek tamamlanamadı."; G.kodu = e.hata || ""; ciz(); hataOdak("sifirla-hata"); });
  }
  return kartSarmal("Yeni şifre belirleyin", [
    h("form", { id: "sifirla-form", novalidate: true, onsubmit: gonder }, sifreAlan("yeni-sifre", "Yeni şifre", "new-password", true), hataKutusu("sifirla-hata", G.hata),
      G.kodu === "gecersiz_baglanti" ? h("a", { "class": "btn", href: "#/sifremi-unuttum", id: "yeni-baglanti" }, "Yeni bağlantı iste") : null,
      h("button", { "class": "btn ana genis", type: "submit", id: "sifirla-gonder", disabled: yuk ? true : null, "aria-busy": yuk ? "true" : null }, yuk ? "Kaydediliyor…" : "Şifreyi kaydet"))]);
}
function ekranSifreBelirle(token) {
  var G = T.sf || (T.sf = { durum: "form", hata: "", e: "", k: false, s: false, ac: "" }), yuk = G.durum === "yukleniyor";
  function gonder(ev) {
    if (ev && ev.preventDefault) ev.preventDefault(); if (yuk) return;
    var sf = sifreDeger("yeni-sifre"); G.hata = ""; G.durum = "yukleniyor"; ciz();
    API.sifreBelirle(token, sf, G.k, G.s, true).then(function () { sf = ""; T.sf = null; benYenile(function () { girisSonrasi(); }); }, function (e) { sf = ""; G.durum = "form"; G.hata = e.mesaj || "İstek tamamlanamadı."; G.kodu = e.hata || ""; ciz(); hataOdak("belirle-hata"); });
  }
  return kartSarmal("Şifrenizi oluşturun", [h("div", null, h("span", { "class": "chip erken", id: "erken-rozet" }, ikon("yildiz"), "Erken kayıt müşterisisiniz")),
    h("form", { id: "belirle-form", novalidate: true, onsubmit: gonder }, sifreAlan("yeni-sifre", "Şifre", "new-password", true),
      onayKutusu(G, "onay-kvkk", "k", "KVKK aydınlatma metnini okudum.", "kvkk", "kvkk_aydinlatma"), onayKutusu(G, "onay-kosul", "s", "Mesafeli satış ve abonelik koşullarını okudum, kabul ediyorum.", "kosul", "kosullar"),
      hataKutusu("belirle-hata", G.hata),
      G.kodu === "gecersiz_baglanti" ? h("a", { "class": "btn", href: "#/sifremi-unuttum", id: "yeni-baglanti" }, "Yeni bağlantı iste") : null,
      h("button", { "class": "btn ana genis", type: "submit", id: "belirle-gonder", disabled: yuk ? true : null, "aria-busy": yuk ? "true" : null }, yuk ? "Kaydediliyor…" : "Şifreyi oluştur ve gir"))]);
}
/* Ayarlar > Hesap: şifre değiştir */
function hesapSilKart() {
  var b = T.ben || {}; if (b.rol === "yonetici") return null;
  var D = T.hs || (T.hs = { ac: false, durum: "", hata: "" }), ifade = typeof b.silme_onay_ifadesi === "string" && b.silme_onay_ifadesi ? b.silme_onay_ifadesi : "HESABIMI SİL";
  function gonder(ev) {
    if (ev && ev.preventDefault) ev.preventDefault(); if (D.durum === "yukleniyor") return;
    var sf = sifreDeger("sil-sifre"), on = (doc.getElementById("sil-onay") || {}).value || "";
    if (!sf) { D.hata = "Şifrenizi yazın."; D.durum = "hata"; ciz(); hataOdak("hesap-sil-hata"); return; }
    if (String(on).replace(/\s+/g, "").toLocaleLowerCase("tr") !== ifade.replace(/\s+/g, "").toLocaleLowerCase("tr")) { D.hata = "Onay için \"" + ifade + "\" ifadesini yazın."; D.durum = "hata"; ciz(); hataOdak("hesap-sil-hata"); return; }
    D.durum = "yukleniyor"; D.hata = ""; ciz();
    API.hesapSil(sf, on).then(function () { sf = ""; T.hs = null; T.ben = null; T.kul = false; girisSifirla(); T.sd = null; bildir("Hesabınız silindi"); git("giris"); ciz(); },
      function (e) { sf = ""; D.durum = "hata"; D.hata = e.durum === 403 && e.hata === "sifre_hatali" ? "Şifre hatalı; hesabınız silinmedi." : e.durum === 403 && e.hata === "yonetici_silinemez" ? "Yönetici hesabı buradan silinemez." : e.durum === 429 ? "Çok fazla deneme; bir süre sonra tekrar deneyin." + bekleNot(e) : e.durum === 400 ? "Onay için \"" + ifade + "\" ifadesini yazın." : (e.mesaj || "İstek tamamlanamadı."); ciz(); hataOdak("hesap-sil-hata"); });
  }
  if (!D.ac) return h("section", { "class": "kart yigin", id: "hesap-sil-kart" }, kartB("Hesabı sil"), h("p", { "class": "muted" }, "Hesabınızı kalıcı olarak silebilirsiniz. Önce ne silinip ne kaldığını göstereceğiz."),
    h("div", null, h("button", { "class": "btn tehlike", type: "button", id: "hesap-sil-ac", onclick: function () { D.ac = true; D.durum = ""; D.hata = ""; ciz(); } }, "Hesabımı sil…")));
  var yuk = D.durum === "yukleniyor";
  return h("section", { "class": "kart yigin", id: "hesap-sil-kart", role: "dialog", "aria-modal": "false", "aria-labelledby": "hesap-sil-baslik" }, h("h2", { id: "hesap-sil-baslik" }, "Hesabı kalıcı olarak sil"),
    h("div", { "class": "bant uyari", id: "hesap-sil-ozet", style: "flex-direction:column;align-items:flex-start;gap:6px" },
      h("p", null, h("b", null, "Silinir: "), "hesabınız, e-posta adresiniz, şifreniz ve ayarlarınız. Bu işlem geri alınamaz."),
      h("p", null, h("b", null, "Kalır: "), "ödeme ve sipariş kayıtları. E-posta ve isim olmadan, yalnızca muhasebe için tutulur."),
      h("p", null, "Erken kayıt hakkınız varsa silmeyle kaybolur ve geri verilmez. Silince aynı e-postayla yeniden kayıt olabilirsiniz.")),
    h("form", { id: "hesap-sil-form", novalidate: true, onsubmit: gonder, "class": "yigin" },
      h("input", { type: "email", name: "username", value: epostaDeger(), autocomplete: "username", hidden: true, tabindex: "-1", "aria-hidden": "true", readonly: true }),
      sifreAlan("sil-sifre", "Şifreniz", "current-password", false),
      h("label", { "class": "alan", "for": "sil-onay" }, "Onay için \"" + ifade + "\" yazın", h("input", { type: "text", id: "sil-onay", autocomplete: "off", autocapitalize: "characters", spellcheck: "false" })),
      D.durum === "hata" ? hataKutusu("hesap-sil-hata", D.hata) : null,
      h("div", { "class": "yatay" }, h("button", { "class": "btn tehlike", type: "submit", id: "hesap-sil-gonder", disabled: yuk ? true : null, "aria-busy": yuk ? "true" : null }, yuk ? "Siliniyor…" : "Hesabımı kalıcı olarak sil"),
        h("button", { "class": "btn", type: "button", id: "hesap-sil-vazgec", disabled: yuk ? true : null, onclick: function () { D.ac = false; D.durum = ""; D.hata = ""; ciz(); } }, "Vazgeç"))));
}
function sifreDegistirKart() {
  var D = T.sd || (T.sd = { durum: "", mesaj: "" });
  function gonder(ev) {
    if (ev && ev.preventDefault) ev.preventDefault(); if (D.durum === "yukleniyor") return;
    var m = sifreDeger("mevcut-sifre"), y = sifreDeger("degis-yeni-sifre"); D.durum = "yukleniyor"; D.mesaj = ""; ciz();
    API.sifreDegistir(m, y).then(function (r) { m = ""; y = ""; D.durum = "ok"; D.mesaj = "Şifreniz değişti. Diğer oturumlar kapatıldı."; ciz(); }, function (e) { m = ""; y = ""; D.durum = "hata"; D.mesaj = e.durum === 403 ? "Mevcut şifre hatalı." : (e.durum === 429 ? "Çok fazla deneme; bir süre sonra tekrar deneyin." + bekleNot(e) : (e.mesaj || "İstek tamamlanamadı.")); ciz(); });
  }
  return h("section", { "class": "kart yigin", id: "sifre-degistir-kart" }, kartB("Şifreyi değiştir"),
    h("form", { id: "sifre-degistir-form", novalidate: true, onsubmit: gonder, "class": "yigin" },
      h("input", { type: "email", name: "username", value: epostaDeger(), autocomplete: "username", hidden: true, tabindex: "-1", "aria-hidden": "true", readonly: true }),
      sifreAlan("mevcut-sifre", "Mevcut şifre", "current-password", false), sifreAlan("degis-yeni-sifre", "Yeni şifre", "new-password", true),
      D.durum === "hata" ? hataKutusu("sifre-degistir-hata", D.mesaj) : null, D.durum === "ok" ? h("div", { "class": "bant", role: "status", id: "sifre-degistir-ok" }, D.mesaj) : null,
      h("div", null, h("button", { "class": "btn ana", type: "submit", id: "sifre-degistir-gonder", disabled: D.durum === "yukleniyor" ? true : null }, D.durum === "yukleniyor" ? "Kaydediliyor…" : "Şifreyi değiştir"))));
}

/* ---- Plan seçimi ---- */
function kontenjanAcik() { var k = T.kont; return !!(k && (k.acik !== undefined ? k.acik : k.dolu < k.toplam)); }
var SHOP_NOT = "Otomatik çekim yok: üyeliğinizi her ay ödeme bağlantısıyla kendiniz yenilersiniz. Ödeme Shopier güvenli ödeme sayfasında yapılır; kart bilgisi bu sitede girilmez.";
function planlariIste() {
  if (T.planIstendi) return; T.planIstendi = true; T.linkler = T.linkler || {};
  API.planlar().then(function (r) { var l = Array.isArray(r) ? r : (r && (r.planlar || r.liste)) || []; l.forEach(function (x) { var u = MR.linkGuvenli(x && x.satin_al_linki); if (x && x.anahtar && u) T.linkler[x.anahtar] = u; if (x && x.anahtar && Number.isFinite(Number(x.tutar)) && Number(x.tutar) > 0) { T.fiyatlar = T.fiyatlar || {}; T.fiyatlar[x.anahtar] = Number(x.tutar); } }); T.planYuk = "hazir"; ciz(); }, function () { T.planYuk = "hazir"; ciz(); });
}
function fiyatFor(plan) { return MR.planFiyati(plan, T.fiyatlar && T.fiyatlar[plan]); }
function linkFor(plan) {
  var b = T.ben, u = b && b.plan === plan ? MR.linkGuvenli(b.satin_al_linki) : "";
  return u || (T.linkler && T.linkler[plan]) || "";
}
var ODEME_NOT = "Ödemeyi tamamladıysanız paketiniz 1–2 dakika içinde açılır; bu sayfa kendini yeniler.";
var IZLE_ACIK_MS = 15000, IZLE_SESSIZ_MS = 60000, IZLE_TOPLAM_MS = 900000;
function odemeIzle() {
  if (T.izleVar || typeof g.setTimeout !== "function") return;
  T.izleVar = true; var gen = T.izleGen = (T.izleGen || 0) + 1;
  var b0 = T.ben || {}, once = String(b0.durum) + "|" + String(b0.erisim_bitis || b0.bitis || b0.ek_sure_bitis || ""), harcanan = 0;
  (function tik() {
    var aralik = T.odemeAcik ? IZLE_ACIK_MS : IZLE_SESSIZ_MS;
    T.izleZ = g.setTimeout(function () {
      T.izleZ = null;
      if (gen !== T.izleGen) return;
      if (!(T.odemeAcik || T.izleSessiz) || !T.ben) { T.izleVar = false; ciz(); return; }
      if (doc.hidden) { tik(); return; }
      harcanan += aralik;
      benYenile(function (b) {
        if (gen !== T.izleGen) return;
        var simdi = b ? String(b.durum) + "|" + String(b.erisim_bitis || b.bitis || b.ek_sure_bitis || "") : once;
        if (b && simdi !== once) {
          T.izleVar = false; T.odemeAcik = false; T.izleSessiz = false; secPlanTemizle();
          if (MR.uyeOzet(b).erisim) { bildir("Paketiniz açıldı."); g.location.hash = "#/"; } else bildir("Ödemeniz alındı, üyeliğiniz güncellendi.");
          ciz(); return;
        }
        if (harcanan < IZLE_TOPLAM_MS && (T.odemeAcik || T.izleSessiz) && T.ben) tik(); else { T.izleVar = false; if (harcanan >= IZLE_TOPLAM_MS) { T.odemeAcik = false; T.izleSessiz = false; T.izleBitti = true; } ciz(); }
      });
    }, aralik);
  })();
}
function izleYeniden() { T.izleBitti = false; T.izleSessiz = false; T.odemeAcik = true; odemeIzle(); benYenile(function () { ciz(); }); ciz(); }
function izleBandi() {
  if (T.izleBitti) return h("div", { "class": "bant bilgi", role: "status", id: "odeme-izle-bitti" }, h("span", null, "Ödemeniz kontrol ediliyor, kısa süre içinde paneliniz açılacak. Bu sayfayı kapatabilirsiniz; giriş yaparak durumu kontrol edebilirsiniz. "), h("button", { "class": "btn kucuk", type: "button", id: "odeme-yeniden", onclick: izleYeniden }, "Yeniden kontrol et"));
  return T.odemeAcik ? h("div", { "class": "bant bilgi", role: "status", id: "odeme-izle" }, ODEME_NOT) : null;
}
function izleBasla() { if (T.ben && T.ben.durum === "odeme_bekliyor" && !T.izleBitti && !T.izleVar) { T.izleSessiz = true; odemeIzle(); } }
function odemeAcildi() { var hizlan = T.izleVar && !T.odemeAcik; T.odemeAcik = true; T.izleBitti = false; if (hizlan) { if (T.izleZ && typeof g.clearTimeout === "function") g.clearTimeout(T.izleZ); T.izleVar = false; T.izleZ = null; } odemeIzle(); if (typeof g.setTimeout === "function") g.setTimeout(ciz, 0); }
/* ---- huni ölçümü: sessiz, fire-and-forget (yalnız plan + olay; adres/içerik YOK). Hata satın almayı ASLA engellemez ---- */
function huniGonder(olay, plan) {
  try {
    plan = planGecerli(plan); if (!plan || !T.ben || typeof g.fetch !== "function") return;
    var p = g.fetch("/api/panel/huni", { method: "POST", credentials: "same-origin", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ olay: olay, plan: plan }) });
    if (p && p.catch) p.catch(function () { /* sessiz */ });
  } catch (e) { /* sessiz */ }
}
function huniPlanGoruldu() {
  if (!T.ben) return; T.huniGor = T.huniGor || {};
  Object.keys(MR.PAKETLER).forEach(function (id) {
    if (T.huniGor[id]) return; var kayit = "";
    try { kayit = g.sessionStorage.getItem("mr.huni.gor." + id) || ""; } catch (e) { kayit = ""; }
    T.huniGor[id] = true; if (kayit) return;
    try { g.sessionStorage.setItem("mr.huni.gor." + id, "1"); } catch (e) { /* bellekte kalır */ }
    huniGonder("plan_goruldu", id);
  });
}
function satinAlDugme(plan, ad, ana, id) {
  var u = linkFor(plan), yuk = T.odemeYuk === plan;
  if (u && T.linkTaze === plan && ad === "Satın al") ad = "Ödeme sayfasını aç"; /* bağlantı yeni hazırlandı: ikinci basışın ne yapacağı etiketten okunur */
  if (u) return h("a", { "class": "btn" + (ana ? " ana" : ""), href: u, target: "_blank", rel: "noopener noreferrer", id: id || null, "data-satin": plan, onclick: function () { if (T.linkTaze !== plan) huniGonder("satin_al_tiklandi", plan); /* bağlantı yeni hazırlandıysa tıklama düğmede zaten kaydedildi */ odemeAcildi(); } }, ad);
  return h("button", { "class": "btn" + (ana ? " ana" : ""), type: "button", id: id || null, "data-satin": plan, disabled: T.odemeYuk ? true : null, onclick: function () { huniGonder("satin_al_tiklandi", plan); odemeBaslat(plan); } }, yuk ? "Hazırlanıyor…" : ad);
}
function epostaUyari() { return h("p", { "class": "muted", id: "eposta-uyari" }, "Shopier'de ödeme yaparken hesabınızdaki e-posta adresini" + (T.ben && T.ben.eposta ? " (" : " "), T.ben && T.ben.eposta ? h("b", { "class": "mono" }, T.ben.eposta) : null, (T.ben && T.ben.eposta ? ")" : "") + " kullanın; farklı adres girerseniz üyeliğiniz otomatik açılmaz."); }
function ekranPlan() {
  planlariIste(); g.setTimeout(huniPlanGoruldu, 0);
  var mevcut = T.ben ? T.ben.plan : null, secili = secPlan(), erkenPlan = T.ben ? planGecerli(T.ben.onerilen_plan) : "", surer = !!(T.ben && (T.ben.durum === "aktif" || T.ben.durum === "ek_sure" || T.ben.durum === "iptal_edildi"));
  var kartlar = Object.keys(MR.PAKETLER).map(function (id) {
    var k = MR.PAKETLER[id], f = fiyatFor(id), mv = id === mevcut, er = !surer && id === erkenPlan, sc = !surer && id === secili && !er, vur = sc || (er && (!secili || secili === id));
    return h("article", { "class": "kart paket" + (id === "radar" ? " onerilen" : "") + (vur ? " secili" : ""), "data-paket": id, "data-secilen": sc ? "1" : null, "data-erken-paket": er ? "1" : null },
      h("h2", null, h("span", null, k.ad), er ? h("span", { "class": "chip kurumsal", id: "erken-paket" }, "Erken kayıtta seçtiğiniz paket") : null, sc ? h("span", { "class": "chip kurumsal", id: "secilen-paket" }, "Seçtiğiniz paket") : null, f.liste ? h("span", { "class": "chip erken" }, "Şimdilik indirimli") : null, mv ? h("span", { "class": "chip kurumsal" }, "Mevcut plan") : null),
      h("div", { "class": "fiyat" }, f.liste ? h("s", { "class": "eski-fiyat", "aria-label": "Eski fiyat " + tl(f.liste) }, tl(f.liste)) : null, f.liste ? " " : null, h("span", { "class": "yeni-fiyat" }, tl(f.tutar)), h("small", null, " / ay")),
      h("ul", null, k.ozellik.map(function (o) { return h("li", null, "✓ " + o); })),
      (surer && !mv) ? h("button", { "class": "btn ana", type: "button", "data-ode": id, disabled: true, "aria-label": k.ad + " planı (üyelik sürerken plan değiştirilemez)" }, "Plan değiştirilemez")
        : satinAlDugme(id, (mv && surer) ? "Yenile" : "Satın al", true));
  });
  return [baslik("Plan seçimi", SHOP_NOT),
    h("div", { "class": "paketler" }, kartlar),
    epostaUyari(),
    surer ? h("p", { "class": "muted", id: "plan-kilit" }, "Üyelik sürerken plan değiştirilemez; yenileme için mevcut plan geçerlidir.") : null,
    izleBandi(),
    h("p", { "class": "muted" }, "İstediğiniz zaman iptal edebilirsiniz; ödediğiniz dönemin sonuna kadar erişiminiz sürer.")];
}
function odemeBaslat(plan) {
  if (T.odemeYuk) return; T.odemeYuk = plan; ciz();
  API.odemeBaglantisi(plan).then(function (r) { T.odemeYuk = ""; var u = MR.linkGuvenli(r && r.url); if (u) { T.linkler = T.linkler || {}; T.linkler[plan] = u; T.linkTaze = plan; T.odak = ["data-satin", plan]; bildir("Ödeme bağlantısı hazır. Ödeme sayfasını açmak için düğmeye bir kez daha basın."); } else bildir("Satın alma bağlantısı henüz hazır değil."); ciz(); },
    function (e) { T.odemeYuk = ""; bildir(e.mesaj || "Satın alma bağlantısı hazırlanamadı"); ciz(); });
}

/* ---- Üyelik durumu ---- */
function trKisa(t) { return t ? MR.trTarih(String(t).slice(0, 10)) : ""; }
function abonelikIptalEt() {
  if (T.abonelikYuk) return; T.abonelikYuk = "iptal"; ciz();
  API.abonelikIptal().then(function () { T.abonelikYuk = ""; T.iptalOnay = false; benYenile(function () { bildir("Abonelik iptal edildi"); T.odak = ["id", "hesap-yeniden"]; ciz(); }); },
    function (e) { T.abonelikYuk = ""; T.iptalOnay = false; T.abonelikHata = (e && e.mesaj) || "İptal tamamlanamadı."; ciz(); });
}
function abonelikYenidenBaslat() {
  if (T.abonelikYuk) return; T.abonelikYuk = "yeniden"; T.abonelikHata = ""; ciz();
  API.abonelikYenidenBaslat().then(function () { T.abonelikYuk = ""; benYenile(function () { bildir("Abonelik yeniden başlatıldı"); ciz(); }); },
    function (e) { T.abonelikYuk = ""; if (e && e.hata === "odeme_gerekli") { T.abonelikHata = "Yeniden başlatmak için yeniden satın almanız gerekir."; ciz(); return; } T.abonelikHata = (e && e.mesaj) || "Abonelik yeniden başlatılamadı."; ciz(); });
}
function kalanCubuk(kalan) {
  var k = Math.max(0, kalan || 0);
  return h("div", { "class": "cubuk-blok" }, h("div", { "class": "cubuk-etiket muted", id: "kalan-etiket" }, "Dönemin kalan süresi: " + k + " gün"),
    h("div", { "class": "cubuk", role: "img", "aria-label": "Kalan süre: " + k + " gün" }, h("i", { style: "width:" + Math.max(3, Math.min(100, Math.round(k / MR.UYE_GUN * 100))) + "%" })));
}
function ekranHesap() {
  var b = T.ben, o = MR.uyeOzet(b), son = b.bekleyen_odeme;
  planlariIste();
  var bit = trKisa(o.bitis), yk = !!T.abonelikYuk, pl = b.plan || (son && son.plan) || "", fy = pl ? fiyatFor(pl) : null;
  function yenileDugme(ad, ana) {
    if (!pl) return h("a", { "class": "btn ana", href: "#/plan", id: "hesap-yenile" }, "Plan seç");
    return satinAlDugme(pl, ad + ": " + MR.PAKETLER[pl].ad + ", " + tl(fy.tutar), ana !== false, "hesap-yenile");
  }
  function iptalBlok() {
    if (!T.iptalOnay) return h("button", { "class": "btn kucuk", type: "button", id: "hesap-iptal", onclick: function () { T.iptalOnay = true; T.abonelikHata = ""; T.odak = ["id", "iptal-evet"]; ciz(); } }, "Aboneliği iptal et");
    return h("div", { "class": "ozet-kutu", id: "iptal-onay", role: "group", "aria-labelledby": "iptal-baslik" }, h("b", { id: "iptal-baslik" }, "Aboneliği iptal etmek istiyor musunuz?"),
      h("p", { "class": "muted" }, "Ödediğiniz dönemin sonuna kadar açık kalır, sonra kapanır; yeniden başlatmak için yeniden satın alırsınız." + (bit ? " Kapanış tarihi: " + bit + "." : "")),
      h("div", { "class": "yatay" }, h("button", { "class": "btn ana", type: "button", id: "iptal-evet", disabled: yk ? true : null, onclick: abonelikIptalEt }, T.abonelikYuk === "iptal" ? "İptal ediliyor…" : "Evet, aboneliği iptal et"),
        h("button", { "class": "btn", type: "button", id: "iptal-vazgec", disabled: yk ? true : null, onclick: function () { T.iptalOnay = false; T.odak = ["id", "hesap-iptal"]; ciz(); } }, "Vazgeç")));
  }
  var hataBant = T.abonelikHata ? h("div", { "class": "bant hata", role: "alert", id: "abonelik-hata" }, T.abonelikHata) : null;
  var izle = izleBandi(); izleBasla();
  var not = h("p", { "class": "muted", id: "yenileme-not" }, SHOP_NOT);
  var govde, kontrol = !!(T.odemeAcik || son);
  if (b.durum === "odeme_bekliyor") {
    govde = [h("div", { "class": "bant", role: "status", id: "durum-bant" }, kontrol ? "Ödeme sayfasını açtınız. Ödemeniz Shopier'de tamamlanınca üyeliğiniz otomatik açılır." : (pl ? "Ödeme bekliyor: henüz bir ödeme alınmadı. Panele erişim ödemeden sonra açılır." : "Henüz plan seçmediniz. Panele erişim, plan seçip ödeme yaptıktan sonra açılır.")),
      h("ol", { "class": "adimlar" }, h("li", null, "Planınızı seçin."), h("li", null, "Shopier ödeme sayfasında ödemeyi yapın."), h("li", null, "Ödemeniz alınınca üyeliğiniz birkaç dakika içinde otomatik açılır ve panele erişiminiz başlar.")),
      not, epostaUyari(), izle,
      son ? h("div", { "class": "ozet-kutu", id: "son-odeme" }, h("b", null, "Seçtiğiniz plan"), h("div", { "class": "muted" }, MR.PAKETLER[son.plan].ad + " · " + tl(son.tutar))) : null,
      h("div", { "class": "yatay" }, pl ? yenileDugme("Satın al") : null,
        h("a", { "class": "btn" + (pl ? "" : " ana"), href: "#/plan", id: "plan-sec" }, pl ? "Planı değiştir" : "Plan seç"))];
  } else if (b.durum === "aktif") {
    govde = [o.yenileme ? h("div", { "class": "bant", role: "status", id: "durum-bant" }, "Yenileme yaklaşıyor: bu dönem " + bit + " tarihinde bitiyor (" + o.kalan + " gün). Sürdürmek için aşağıdaki düğmeyle yenileyin.") : h("div", { "class": "bant bilgi", role: "status", id: "durum-bant" }, "Üyeliğiniz aktif. Bu dönem " + bit + " tarihinde bitiyor (" + o.kalan + " gün kaldı)."),
      not,
      kalanCubuk(o.kalan),
      epostaUyari(), izle, hataBant,
      h("div", { "class": "yatay" }, yenileDugme("Yenile", o.yenileme), iptalBlok())];
  } else if (b.durum === "iptal_edildi") {
    govde = [h("div", { "class": "bant", role: "status", id: "durum-bant" }, "Aboneliğiniz iptal edildi; " + bit + " tarihinde, ödediğiniz dönemin sonunda kapanacak. O tarihe kadar erişiminiz sürer."),
      kalanCubuk(o.kalan),
      not, hataBant,
      h("div", { "class": "yatay" }, h("button", { "class": "btn ana", type: "button", id: "hesap-yeniden", disabled: yk ? true : null, onclick: abonelikYenidenBaslat }, T.abonelikYuk === "yeniden" ? "Başlatılıyor…" : "Aboneliği yeniden başlat"))];
  } else if (b.durum === "ek_sure") {
    govde = [h("div", { "class": "bant", role: "status", id: "durum-bant" }, "Ödeme süresi doldu. " + bit + " tarihine kadar ek süre tanındı. Bu tarihten sonra plan pasif olur."),
      not, epostaUyari(), izle, h("div", { "class": "yatay" }, yenileDugme("Yenile"))];
  } else {
    govde = [h("div", { "class": "bant hata", role: "status", id: "durum-bant" }, "Planınız pasif: panele erişim kapalı. Verileriniz silinmez; yenilediğinizde kaldığınız yerden devam edersiniz."),
      not, epostaUyari(), izle,
      h("div", { "class": "yatay" }, yenileDugme("Yenile"), h("a", { "class": "btn", href: "#/plan", id: "plan-degistir" }, "Planı değiştir"))];
  }
  var chipSinif = (b.durum === "aktif" && !o.yenileme) ? "kurumsal" : b.durum === "kapali" ? "" : "uyari";
  var etiket = (b.durum === "odeme_bekliyor" && kontrol) ? "Ödeme kontrol ediliyor" : o.etiket;
  var bitisEt = b.durum === "aktif" ? "Dönem sonu" : b.durum === "iptal_edildi" ? "Kapanış tarihi" : b.durum === "ek_sure" ? "Ek süre bitişi" : "Bitiş";
  return [baslik("Üyelik", "Hesabınızın durumu, planınız ve ödeme bilgisi."),
    h("section", { "class": "kart yigin", id: "uyelik-karti" },
      h("h2", null, h("span", null, "Üyelik durumu"), h("span", { "class": "chip " + chipSinif, id: "durum-chip" }, etiket)),
            h("dl", { "class": "ozet" }, h("dt", null, "E-posta"), h("dd", { "class": "mono" }, b.eposta), h("dt", null, "Plan"), h("dd", null, (!o.erisim && !b.plan && son) ? MR.PAKETLER[son.plan].ad + " (seçildi)" : (b.plan ? MR.PAKETLER[b.plan].ad : "Henüz seçilmedi")), bit ? [h("dt", null, bitisEt), h("dd", { "class": "mono" }, bit)] : null,
        null),
      govde),
    o.erisim ? h("section", { "class": "kart yatay", style: "justify-content:space-between" }, h("div", null, h("h3", null, "Panel"), h("span", { "class": "muted" }, "Mağaza listesi, analiz ve alarmlar.")), h("a", { "class": "btn ana", href: "#/", id: "panele-git" }, "Panele git")) : null];
}

/* ---- Yönetici: elle ödeme onayı ---- */
function yonYukle() {
  var Y = T.yon; Y.istendi = true;
  API.yoneticiBekleyenler().then(function (r) { Y.liste = r.bekleyenler; Y.eslesmeyen = Array.isArray(r.eslesmeyen_odemeler) ? r.eslesmeyen_odemeler : []; Y.testler = Array.isArray(r.shopier_testler) ? r.shopier_testler : []; Y.kupon = kuponSayac(r); Y.gecis = Array.isArray(r.fiyat_gecisleri) ? r.fiyat_gecisleri : []; return API.yoneticiDenetim(); }).then(function (d) { Y.denetim = d; Y.yuk = "hazir"; ciz(); },
    function (e) { Y.yuk = "hata"; Y.hata = (e && e.mesaj) || "Liste alınamadı"; ciz(); });
}
/* ---- Geri bildirim (air-27a): üyeyle birebir yazışma + yönetici konuşma listesi. Metinler düz metin, yalnız textContent ---- */
var GB_LIMIT = 2000, GB_SAYAC_ESIK = 1800, KONU_AD = { oneri: "Öneri", hata: "Hata", soru: "Soru", diger: "Diğer" };
var GB = { yuk: "", mesajlar: [], durum: null, sonraki: null, okunmamis: 0, metin: "", konu: "", gonderiyor: false, hata: "", istemci: "", eskiYuk: false };
var YG = { yuk: "", liste: [], toplam: 0, durum: "tumu", sayfa: 1, hata: "", dYuk: "", dId: "", konusma: null, mesajlar: [], sonraki: null, dHata: "", metin: "", gonderiyor: false, not: "", istemci: "", eskiYuk: false };
function yoneticiMi() { return !!(T.ben && (T.ben.yonetici === true || T.ben.rol === "yonetici")); }
function gbMenuOge() { var n = T.ben && T.ben.geri_bildirim_okunmamis > 0 ? T.ben.geri_bildirim_okunmamis : 0; return { r: "geri-bildirim", ad: "Geri bildirim", ik: "sohbet", rz: n || null, rzAd: n ? n + " okunmamış cevap" : null }; }
function gbYonMenuOge() { var n = T.ben && T.ben.geri_bildirim_yonetici_okunmamis > 0 ? T.ben.geri_bildirim_yonetici_okunmamis : 0; return { r: "geri-bildirimler", ad: "Geri bildirimler", ik: "sohbet", rz: n || null, rzAd: n ? n + " okunmamış konuşma" : null }; }
function gbIstemciId() { return "gb-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10); }
function zamanGoreli(iso) {
  var t = String(iso || ""); if (!t) return ""; var d = new Date(/(Z|[+-]\d{2}:?\d{2})$/.test(t) ? t : t + "Z"); if (isNaN(d.getTime())) return "";
  var sn = Math.round((Date.now() - d.getTime()) / 1000); if (sn < 45) return "az önce"; if (sn < 3600) return Math.max(1, Math.round(sn / 60)) + " dk önce"; if (sn < 86400) return Math.floor(sn / 3600) + " sa önce";
  if (sn < 172800) return "dün"; if (sn < 7 * 86400) return Math.floor(sn / 86400) + " gün önce"; return trZaman(t).slice(0, 10);
}
function gbHataMetni(e) { var m = (e && e.mesaj) || "İstek tamamlanamadı."; if (e && e.durum === 429) m += bekleNot(e); return m; }
function gbBalon(m, benim, etiket) {
  return h("div", { "class": "gb-satir " + (benim ? "benim" : "karsi") }, h("div", { "class": "gb-balon" }, etiket ? h("b", { "class": "gb-etiket" }, etiket) : null, h("p", { "class": "gb-metin" }, String(m.metin == null ? "" : m.metin)),
    h("span", { "class": "gb-zaman", title: trZaman(m.zaman) }, (m.konu && KONU_AD[m.konu] ? KONU_AD[m.konu] + " · " : "") + zamanGoreli(m.zaman))));
}
function gbAltaIn(id) { g.setTimeout(function () { var e = doc.getElementById(id); if (e) e.scrollTop = e.scrollHeight; }, 0); }
function gbSayacGuncelle(on, uzunluk, dugmeId, bos) {
  var sy = doc.getElementById(on), d = doc.getElementById(dugmeId);
  if (sy) { if (uzunluk >= GB_SAYAC_ESIK) { sy.removeAttribute("hidden"); sy.textContent = uzunluk.toLocaleString("tr-TR") + " / " + GB_LIMIT.toLocaleString("tr-TR"); } else sy.setAttribute("hidden", ""); }
  if (d) { if (bos) d.setAttribute("disabled", ""); else d.removeAttribute("disabled"); }
}
function gbYazma(durum, metin, konuSec, onInput, onGonder, gonderiyor, hata, etiket, dugme, idler) {
  var ta = h("textarea", { id: idler.ta, rows: "4", maxlength: String(GB_LIMIT), "aria-describedby": idler.sayac + (hata ? " " + idler.hata : ""), autocomplete: "off", "aria-invalid": hata ? "true" : null, value: metin,
    oninput: function (e) { var v = e.target.value; onInput(v); gbSayacGuncelle(idler.sayac, v.length, idler.btn, !v.trim() || gonderiyor); },
    onkeydown: function (e) { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { if (e.preventDefault) e.preventDefault(); onGonder(); } } });
  return h("form", { "class": "gb-yaz", novalidate: "", onsubmit: function (e) { if (e && e.preventDefault) e.preventDefault(); onGonder(); } },
    h("div", { "class": "alan" }, h("label", { "for": idler.ta }, etiket), konuSec || null, ta),
    h("p", { "class": "muted gb-uyari" }, "Lütfen kişisel veri, şifre veya kart bilgisi yazmayın."),
    h("div", { "class": "gb-alt" }, h("span", { "class": "muted gb-sayac", id: idler.sayac, hidden: metin.length >= GB_SAYAC_ESIK ? null : "" }, metin.length >= GB_SAYAC_ESIK ? metin.length.toLocaleString("tr-TR") + " / " + GB_LIMIT.toLocaleString("tr-TR") : ""),
      h("span", { "class": "muted gb-ipucu" }, "Ctrl/⌘ + Enter ile gönderin"),
      h("button", { "class": "btn ana", type: "submit", id: idler.btn, disabled: (!metin.trim() || gonderiyor) ? true : null, "aria-busy": gonderiyor ? "true" : null }, gonderiyor ? "Gönderiliyor…" : dugme)),
    hata ? h("p", { "class": "gb-hata", id: idler.hata, role: "alert" }, hata) : null);
}
function gbYukle() {
  if (GB.yuk === "yukleniyor") return; GB.yuk = "yukleniyor";
  API.geriBildirimGetir().then(function (r) { GB.mesajlar = (r && r.mesajlar) || []; GB.durum = r ? r.durum : null; GB.sonraki = r && r.sonraki != null ? r.sonraki : null; GB.okunmamis = (r && r.okunmamis) || 0; GB.yuk = "hazir"; GB.hata = ""; ciz(); gbAltaIn("gb-liste"); gbOkundu(); },
    function (e) { if (e && e.durum === 401) { T.ben = null; git("giris"); ciz(); return; } GB.yuk = "hata"; GB.hata = gbHataMetni(e); ciz(); });
}
function gbOkundu() {
  if (!(GB.okunmamis > 0 || (T.ben && T.ben.geri_bildirim_okunmamis > 0))) return;
  API.geriBildirimOkundu().then(function () { GB.okunmamis = 0; if (T.ben) T.ben.geri_bildirim_okunmamis = 0; yanCiz(); }, function () { /* sayaç sonra yenilenir */ });
}
function gbEski() {
  if (GB.eskiYuk || GB.sonraki == null) return; GB.eskiYuk = true; ciz();
  API.geriBildirimGetir(GB.sonraki).then(function (r) { GB.mesajlar = ((r && r.mesajlar) || []).concat(GB.mesajlar); GB.sonraki = r && r.sonraki != null ? r.sonraki : null; GB.eskiYuk = false; T.odak = ["id", "gb-eski"]; ciz(); }, function (e) { GB.eskiYuk = false; GB.hata = gbHataMetni(e); ciz(); });
}
function gbGonder() {
  var m = GB.metin.trim(); if (!m || GB.gonderiyor || m.length > GB_LIMIT) return;
  if (!GB.istemci) GB.istemci = gbIstemciId(); GB.gonderiyor = true; GB.hata = ""; T.odak = ["id", "gb-metin"]; ciz();
  API.geriBildirimGonder(m, GB.konu, GB.istemci).then(function (r) { GB.gonderiyor = false; GB.istemci = ""; if (r && r.mesaj) GB.mesajlar.push(r.mesaj); GB.durum = (r && r.durum) || "acik"; GB.metin = ""; GB.konu = ""; GB.hata = ""; T.odak = ["id", "gb-metin"]; ciz(); gbAltaIn("gb-liste"); },
    function (e) { GB.gonderiyor = false; if (e && e.durum === 401) { T.ben = null; git("giris"); ciz(); return; } GB.hata = gbHataMetni(e); T.odak = ["id", "gb-metin"]; ciz(); });
}
function ekranGeriBildirim() {
  var bas = baslik("Geri bildirim", "Fikir, hata ya da soru yazın; buradan cevaplarız.");
  if (GB.yuk === "") gbYukle();
  if (GB.yuk === "yukleniyor" || GB.yuk === "") return [bas, h("section", { "class": "kart gb-kart" }, iskeletler(3))];
  if (GB.yuk === "hata") return [bas, h("section", { "class": "kart bos gb-kart", id: "gb-yuk-hata", role: "alert" }, h("h2", null, "Mesajlar yüklenemedi"), h("p", null, GB.hata), h("button", { "class": "btn ana", type: "button", id: "gb-yeniden", onclick: function () { GB.yuk = ""; ciz(); } }, "Tekrar dene"))];
  var konuSec = h("div", { "class": "gb-konular", role: "group", "aria-label": "Konu (isteğe bağlı)" }, Object.keys(KONU_AD).map(function (k) { return h("button", { "class": "chip gb-konu", type: "button", "data-konu": k, "aria-pressed": String(GB.konu === k), onclick: function () { GB.konu = GB.konu === k ? "" : k; T.odak = ["data-konu", k]; ciz(); } }, KONU_AD[k]); }));
  var liste = GB.mesajlar.length ? h("div", { "class": "gb-liste", id: "gb-liste", role: "log", "aria-label": "Yazışma", tabindex: "0" },
    GB.sonraki != null ? h("button", { "class": "btn kucuk gb-eski", type: "button", id: "gb-eski", disabled: GB.eskiYuk ? true : null, onclick: gbEski }, GB.eskiYuk ? "Yükleniyor…" : "Daha eski mesajlar") : null,
    GB.mesajlar.map(function (m) { return m.yon === "uye" ? gbBalon(m, true, null) : gbBalon(m, false, "Mağaza Radarı"); }),
    GB.durum === "cozuldu" ? h("p", { "class": "gb-durum muted" }, "Bu konuşma çözüldü olarak işaretli. Yeni mesaj yazarsanız yeniden açılır.") : null)
    : h("div", { "class": "gb-bos", id: "gb-bos" }, ikon("sohbet"), h("p", null, "Fikir, hata ya da soru… Bize yazın, buradan cevaplarız."));
  return [bas, h("section", { "class": "kart gb-kart" }, liste,
    gbYazma(GB.durum, GB.metin, konuSec, function (v) { GB.metin = v; }, gbGonder, GB.gonderiyor, GB.hata, "Mesajınız", "Gönder", { ta: "gb-metin", sayac: "gb-sayac", btn: "gb-gonder", hata: "gb-hata" }))];
}
/* yönetici konuşma listesi */
var YG_DURUMLAR = [["tumu", "Tümü"], ["okunmadi", "Okunmadı"], ["acik", "Açık"], ["cozuldu", "Çözüldü"]], YG_LIMIT = 25;
function ygYukle() {
  if (YG.yuk === "yukleniyor") return; YG.yuk = "yukleniyor";
  API.yoneticiGBListe(YG.durum, YG.sayfa, YG_LIMIT).then(function (r) { YG.liste = (r && r.konusmalar) || []; YG.toplam = (r && r.toplam) || 0; if (T.ben && r && r.okunmamis_konusma != null) T.ben.geri_bildirim_yonetici_okunmamis = r.okunmamis_konusma; YG.yuk = "hazir"; YG.hata = ""; ciz(); },
    function (e) { if (e && e.durum === 401) { T.ben = null; git("giris"); ciz(); return; } if (e && e.durum === 403) { git("geri-bildirim"); return; } YG.yuk = "hata"; YG.hata = gbHataMetni(e); ciz(); });
}
function ygListe() {
  var sekmeler = h("div", { "class": "segment kucuk gb-suz", role: "group", "aria-label": "Durum süzgeci" }, YG_DURUMLAR.map(function (d) { return h("button", { "class": "sekme", type: "button", "data-durum": d[0], "aria-pressed": String(YG.durum === d[0]), onclick: function () { YG.durum = d[0]; YG.sayfa = 1; YG.yuk = ""; T.odak = ["data-durum", d[0]]; ciz(); } }, d[1]); }));
  var govde;
  if (YG.yuk === "hata") govde = h("div", { "class": "bant hata", role: "alert", id: "yg-hata" }, YG.hata + " ", h("button", { "class": "btn kucuk", type: "button", id: "yg-yeniden", onclick: function () { YG.yuk = ""; ciz(); } }, "Tekrar dene"));
  else if (YG.yuk !== "hazir") govde = iskeletler(3);
  else if (!YG.liste.length) govde = h("p", { "class": "muted", id: "yg-bos" }, "Bu süzgeçle konuşma yok.");
  else govde = h("ul", { "class": "gb-konusmalar", id: "yg-liste" }, YG.liste.map(function (k) {
    return h("li", null, h("a", { "class": "gb-konusma" + (k.okunmadi ? " okunmadi" : ""), href: "#/geri-bildirimler/" + encodeURIComponent(k.id), "data-id": String(k.id) },
      h("span", { "class": "gb-k-ust" }, h("b", { "class": "gb-k-eposta" }, k.eposta || ""), h("span", { "class": "gb-zaman", title: trZaman(k.son_zaman) }, zamanGoreli(k.son_zaman))),
      h("span", { "class": "gb-k-ozet" }, k.son_ozet || ""),
      h("span", { "class": "gb-k-alt" }, k.okunmadi ? h("span", { "class": "chip vurgu" }, "Okunmadı") : null, h("span", { "class": "chip" }, k.durum === "cozuldu" ? "Çözüldü" : "Açık"), h("span", { "class": "muted" }, (k.mesaj_sayisi || 0) + " mesaj"))));
  }));
  var sn = Math.max(1, Math.ceil(YG.toplam / YG_LIMIT));
  var say = YG.yuk === "hazir" && sn > 1 ? h("nav", { "class": "gb-sayfa", "aria-label": "Sayfalar" },
    h("button", { "class": "btn kucuk", type: "button", id: "yg-onceki", disabled: YG.sayfa <= 1 ? true : null, onclick: function () { YG.sayfa--; YG.yuk = ""; ciz(); } }, "Önceki"), h("span", { "class": "muted" }, "Sayfa " + YG.sayfa + " / " + sn),
    h("button", { "class": "btn kucuk", type: "button", id: "yg-sonraki", disabled: YG.sayfa >= sn ? true : null, onclick: function () { YG.sayfa++; YG.yuk = ""; ciz(); } }, "Sonraki")) : null;
  return [baslik("Geri bildirimler", "Üyelerden gelen yazışmalar."), h("section", { "class": "kart gb-kart" }, sekmeler, govde, say)];
}
function ygDetayYukle(id) {
  if (YG.dYuk === "yukleniyor") return; YG.dYuk = "yukleniyor"; YG.dId = id;
  API.yoneticiGBDetay(id).then(function (r) { YG.konusma = r && r.konusma; YG.mesajlar = (r && r.mesajlar) || []; YG.sonraki = r && r.sonraki != null ? r.sonraki : null; YG.dYuk = "hazir"; YG.dHata = ""; YG.metin = ""; YG.not = ""; ciz(); gbAltaIn("yg-mesajlar");
      API.yoneticiGBOkundu(id).then(function () { benYenile(function () { yanCiz(); }); }, function () {}); },
    function (e) { if (e && e.durum === 401) { T.ben = null; git("giris"); ciz(); return; } if (e && e.durum === 403) { git("geri-bildirim"); return; } YG.dYuk = "hata"; YG.dHata = e && e.durum === 404 ? "Konuşma bulunamadı." : gbHataMetni(e); ciz(); });
}
function ygEposta(r) {
  var d = r && r.eposta_durum; if (r && r.eposta_gonderildi) return "Cevap kaydedildi, üyeye e-posta bildirimi gitti.";
  var n = { kapali: "e-posta bildirimi kapalı", hatirlatma_bekliyor: "üyeye az önce bildirim gitmişti, yeni e-posta gönderilmedi", test_alici_disi: "e-posta bildirimi test modunda gitmedi", kota: "e-posta kotası doldu", gonderilemedi: "e-posta gönderilemedi" }[d];
  if (d === "kapali") return "Cevap kaydedildi. Üye e-postayla bilgilendirilmedi, menü rozetinden görecek.";
  return "Cevap kaydedildi" + (n ? "; " + n : "") + ". Üye paneli açınca görür.";
}
function ygCevapla() {
  var m = YG.metin.trim(); if (!m || YG.gonderiyor || m.length > GB_LIMIT) return;
  if (!YG.istemci) YG.istemci = gbIstemciId(); YG.gonderiyor = true; YG.dHata = ""; YG.not = ""; T.odak = ["id", "yg-metin"]; ciz();
  API.yoneticiGBCevap(YG.dId, m, YG.istemci).then(function (r) { YG.gonderiyor = false; YG.istemci = ""; if (r && r.mesaj) YG.mesajlar.push(r.mesaj); if (r && r.durum && YG.konusma) YG.konusma.durum = r.durum; YG.metin = ""; YG.not = ygEposta(r); T.odak = ["id", "yg-metin"]; ciz(); gbAltaIn("yg-mesajlar"); },
    function (e) { YG.gonderiyor = false; YG.dHata = gbHataMetni(e); T.odak = ["id", "yg-metin"]; ciz(); });
}
function ygDurumDegis() {
  var yeni = YG.konusma && YG.konusma.durum === "cozuldu" ? "acik" : "cozuldu";
  API.yoneticiGBDurum(YG.dId, yeni).then(function (r) { YG.konusma.durum = (r && r.durum) || yeni; YG.yuk = ""; T.odak = ["id", "yg-durum"]; ciz(); }, function (e) { YG.dHata = gbHataMetni(e); ciz(); });
}
function ygEski() {
  if (YG.eskiYuk || YG.sonraki == null) return; YG.eskiYuk = true; ciz();
  API.yoneticiGBDetay(YG.dId, YG.sonraki).then(function (r) { YG.mesajlar = ((r && r.mesajlar) || []).concat(YG.mesajlar); YG.sonraki = r && r.sonraki != null ? r.sonraki : null; YG.eskiYuk = false; T.odak = ["id", "yg-eski"]; ciz(); }, function (e) { YG.eskiYuk = false; YG.dHata = gbHataMetni(e); ciz(); });
}
function ygDetay(id) {
  var geri = h("a", { "class": "btn kucuk gb-geri", href: "#/geri-bildirimler", id: "yg-geri" }, ikon("geri"), "Tüm konuşmalar");
  if (YG.dId !== id) { YG.dYuk = ""; YG.konusma = null; YG.mesajlar = []; }
  if (YG.dYuk === "") ygDetayYukle(id);
  if (YG.dYuk === "" || YG.dYuk === "yukleniyor") return [baslik("Geri bildirim"), h("section", { "class": "kart gb-kart" }, geri, iskeletler(3))];
  if (YG.dYuk === "hata") return [baslik("Geri bildirim"), h("section", { "class": "kart bos gb-kart", role: "alert", id: "yg-d-hata" }, geri, h("p", null, YG.dHata), h("button", { "class": "btn ana", type: "button", id: "yg-d-yeniden", onclick: function () { YG.dYuk = ""; ciz(); } }, "Tekrar dene"))];
  var k = YG.konusma || {}, coz = k.durum === "cozuldu";
  return [baslik("Geri bildirim", k.eposta || "", null), h("section", { "class": "kart gb-kart" },
    h("div", { "class": "gb-d-ust" }, geri, h("span", { "class": "chip", id: "yg-durum-chip" }, coz ? "Çözüldü" : "Açık"), h("button", { "class": "btn kucuk", type: "button", id: "yg-durum", onclick: ygDurumDegis }, coz ? "Yeniden aç" : "Çözüldü olarak işaretle")),
    h("div", { "class": "gb-liste", id: "yg-mesajlar", role: "log", "aria-label": "Yazışma", tabindex: "0" },
      YG.sonraki != null ? h("button", { "class": "btn kucuk gb-eski", type: "button", id: "yg-eski", disabled: YG.eskiYuk ? true : null, onclick: ygEski }, YG.eskiYuk ? "Yükleniyor…" : "Daha eski mesajlar") : null,
      YG.mesajlar.map(function (m) { return m.yon === "uye" ? gbBalon(m, false, k.eposta || "Üye") : gbBalon(m, true, "Siz"); })),
    gbYazma(k.durum, YG.metin, null, function (v) { YG.metin = v; }, ygCevapla, YG.gonderiyor, YG.dHata, "Cevabınız", "Cevapla", { ta: "yg-metin", sayac: "yg-sayac", btn: "yg-cevapla", hata: "yg-hata-m" }),
    YG.not ? h("p", { "class": "gb-not", id: "yg-not", role: "status" }, YG.not) : null)];
}
function ekranGBYonetici(alt) {
  if (alt) return ygDetay(alt);
  if (YG.yuk === "") ygYukle();
  return ygListe();
}
/* ---- sessiz yenileme (60 sn): menü rozetleri + geri bildirim ekranları. Sekme gizliyken durur; hata sessiz, geri çekilmeli ---- */
var YEN = { t: null, adim: 60000, calisiyor: false }, YEN_ARA = 60000, YEN_TAVAN = 300000;
function yenDur() { if (YEN.t) { g.clearTimeout(YEN.t); YEN.t = null; } }
function yenPlanla(ms) { yenDur(); if (doc.hidden) return; YEN.t = g.setTimeout(yenTik, ms); if (YEN.t && YEN.t.unref) YEN.t.unref(); }
function rozetImza() { var b = T.ben || {}; return [b.geri_bildirim_okunmamis | 0, b.geri_bildirim_yonetici_okunmamis | 0].join("/"); }
function sessizCiz() {
  var a = doc.activeElement, odak = a && a.getAttribute ? a.getAttribute("id") : null, s0 = a ? a.selectionStart : null, s1 = a ? a.selectionEnd : null;
  var kon = ANA ? ANA.scrollTop : 0, pg = g.pageYOffset || 0;
  var log = ["gb-liste", "yg-mesajlar"].map(function (i) { var e = doc.getElementById(i); return e ? [i, e.scrollTop, e.scrollHeight - e.clientHeight - e.scrollTop <= 24] : null; }).filter(Boolean);
  ciz();
  if (ANA) ANA.scrollTop = kon; if (g.scrollTo && pg) g.scrollTo(0, pg);
  log.forEach(function (l) { var e = doc.getElementById(l[0]); if (e) e.scrollTop = l[2] ? e.scrollHeight : l[1]; });
  var ea = odak ? doc.getElementById(odak) : null; if (ea && s0 != null && ea.setSelectionRange) { try { ea.setSelectionRange(s0, s1); } catch (e) { /* seçim yok */ } }
}
function yenBirlestir(eski, yeni) { var ilk = yeni.length ? yeni[0].id : null; return (ilk == null ? eski : eski.filter(function (m) { return m.id < ilk; })).concat(yeni); }
function yenEkran() {
  var r = T.rota, a0 = r[0], a1 = r[1];
  if (a0 === "geri-bildirim" && GB.yuk === "hazir" && !GB.gonderiyor && !GB.eskiYuk) {
    return API.geriBildirimGetir().then(function (x) {
      if (T.rota[0] !== "geri-bildirim" || GB.gonderiyor || !x) return; var yeni = x.mesajlar || [], son = GB.mesajlar.length ? GB.mesajlar[GB.mesajlar.length - 1].id : null, ysn = yeni.length ? yeni[yeni.length - 1].id : null;
      if (ysn === son && x.durum === GB.durum) return; GB.mesajlar = yenBirlestir(GB.mesajlar, yeni); GB.durum = x.durum; GB.okunmamis = x.okunmamis || 0; sessizCiz(); gbAltaIn("gb-liste"); gbOkundu();
    });
  }
  if (a0 === "geri-bildirimler" && !a1 && YG.yuk === "hazir") {
    return API.yoneticiGBListe(YG.durum, YG.sayfa, YG_LIMIT).then(function (x) {
      if (T.rota[0] !== "geri-bildirimler" || T.rota[1] || !x) return; var yl = x.konusmalar || []; if (JSON.stringify(yl) === JSON.stringify(YG.liste) && x.toplam === YG.toplam) return;
      YG.liste = yl; YG.toplam = x.toplam || 0; if (T.ben && x.okunmamis_konusma != null) T.ben.geri_bildirim_yonetici_okunmamis = x.okunmamis_konusma; yanCiz(); sessizCiz();
    });
  }
  if (a0 === "geri-bildirimler" && a1 && YG.dYuk === "hazir" && YG.dId === a1 && !YG.gonderiyor && !YG.eskiYuk) {
    return API.yoneticiGBDetay(a1).then(function (x) {
      if (T.rota[1] !== a1 || YG.gonderiyor || !x) return; var yeni = x.mesajlar || [], son = YG.mesajlar.length ? YG.mesajlar[YG.mesajlar.length - 1].id : null, ysn = yeni.length ? yeni[yeni.length - 1].id : null;
      if (ysn === son && (x.konusma || {}).durum === (YG.konusma || {}).durum) return; YG.mesajlar = yenBirlestir(YG.mesajlar, yeni); YG.konusma = x.konusma || YG.konusma; sessizCiz(); gbAltaIn("yg-mesajlar");
      API.yoneticiGBOkundu(a1).then(function () { benYenile(function () { yanCiz(); }); }, function () { /* sonraki turda */ });
    });
  }
  return Promise.resolve();
}
function yenIs() {
  var onceki = rozetImza();
  return API.ben().then(function (b) { if (!T.ben) return; T.ben = b; if (rozetImza() !== onceki) yanCiz(); return yenEkran(); });
}
function yenTik() {
  YEN.t = null; if (doc.hidden) return;
  if (!T.ben || YEN.calisiyor) { yenPlanla(YEN_ARA); return; }
  YEN.calisiyor = true;
  yenIs().then(function () { YEN.calisiyor = false; YEN.adim = YEN_ARA; yenPlanla(YEN.adim); },
    function (e) { YEN.calisiyor = false; var sn = e && e.durum === 429 && e.tekrar_sn ? e.tekrar_sn * 1000 : 0; YEN.adim = Math.min(Math.max(YEN.adim * 2, sn), YEN_TAVAN); yenPlanla(YEN.adim); });
}
function yenGorunurluk() { if (doc.hidden) { yenDur(); return; } yenDur(); YEN.adim = YEN_ARA; yenTik(); }
/* ---- Kaynaklar (yalnız yönetici): kayıt kaynağı başına hesap + ödenmiş sayısı ---- */
var KY = { yuk: "", gun: 30, veri: null, hata: "", huni: null, huniHata: "" }, KY_GUNLER = [7, 30, 90, 365];
function kyYukle() {
  if (KY.yuk === "yukleniyor") return; KY.yuk = "yukleniyor";
  KY.huni = null; KY.huniHata = ""; var gun0 = KY.gun;
  API.yoneticiHuni(gun0).then(function (r) { if (KY.gun === gun0) { KY.huni = r || null; KY.huniHata = ""; if (KY.yuk === "hazir") ciz(); } }, function (e) { if (KY.gun === gun0) { KY.huniHata = gbHataMetni(e); if (KY.yuk === "hazir") ciz(); } });
  API.yoneticiKaynaklar(KY.gun).then(function (r) { KY.veri = r || null; KY.yuk = "hazir"; KY.hata = ""; ciz(); },
    function (e) { if (e && e.durum === 401) { T.ben = null; git("giris"); ciz(); return; } if (e && e.durum === 403) { git("hesap"); return; } KY.yuk = "hata"; KY.hata = gbHataMetni(e); ciz(); });
}
function kyOran(k, o) { return k > 0 ? "%" + (Math.round(o * 1000 / k) / 10).toLocaleString("tr-TR") : "—"; }
function kyHuni() {
  var v = KY.huni, govde;
  if (KY.huniHata) govde = h("div", { "class": "bant hata", role: "alert", id: "huni-hata" }, "Satın alma hunisi yüklenemedi: " + KY.huniHata + " ", h("button", { "class": "btn kucuk", type: "button", id: "huni-yeniden", onclick: function () { KY.yuk = ""; ciz(); } }, "Tekrar dene"));
  else if (!v) govde = iskeletler(2);
  else {
    var top = v.toplam || {}, sat = (v.planlar || []).filter(function (x) { return MR.PAKETLER[x.plan]; });
    govde = [h("div", { "class": "tablo-kap" }, h("table", { "class": "onizle ky-tablo", id: "huni-tablo" },
        h("thead", null, h("tr", null, h("th", { scope: "col" }, "Plan"), h("th", { scope: "col", "class": "sayi" }, "Plan sayfası görüldü"), h("th", { scope: "col", "class": "sayi" }, "Satın al tıklandı"), h("th", { scope: "col", "class": "sayi" }, "Ödendi"))),
        h("tbody", null, sat.map(function (x) { return h("tr", { "data-plan": x.plan }, h("td", null, MR.PAKETLER[x.plan].ad), h("td", { "class": "sayi" }, String(x.plan_goruldu | 0)), h("td", { "class": "sayi" }, String(x.satin_al_tiklandi | 0)), h("td", { "class": "sayi" }, String(x.odendi | 0))); })),
        h("tfoot", null, h("tr", { id: "huni-toplam" }, h("th", { scope: "row" }, "Toplam"), h("td", { "class": "sayi" }, String(top.plan_goruldu | 0)), h("td", { "class": "sayi" }, String(top.satin_al_tiklandi | 0)), h("td", { "class": "sayi" }, String(top.odendi | 0)))))),
      h("p", { "class": "muted ky-not" }, "Sayılar benzersiz üye sayısıdır (olay sayısı değil); toplam, plan toplamı değil benzersiz üyedir. Kişi bilgisi yok."),
      v.kucuk_hucre ? h("p", { "class": "muted ky-not", id: "huni-az-veri" }, "Az veri: 1-4 arası sayılar yorum için yetersiz olabilir.") : null];
  }
  return h("section", { "class": "kart yigin ky-kart", id: "huni-kart" }, kartB("Satın alma hunisi"), govde);
}
function ekranKaynaklar() {
  var bas = baslik("Kaynaklar", "Kayıt bağlantısındaki etikete göre açılan hesaplar.", h("span", { "class": "chip uyari" }, "Yalnız yönetici görünümü"));
  var geri = h("a", { "class": "btn kucuk gb-geri", href: "#/yonetici", id: "ky-geri" }, ikon("geri"), "Yönetici paneli");
  if (KY.yuk === "") kyYukle();
  var suz = h("div", { "class": "segment kucuk gb-suz", role: "group", "aria-label": "Dönem" }, KY_GUNLER.map(function (d) { return h("button", { "class": "sekme", type: "button", "data-gun": String(d), "aria-pressed": String(KY.gun === d), onclick: function () { KY.gun = d; KY.yuk = ""; T.odak = ["data-gun", String(d)]; ciz(); } }, d + " gün"); }));
  var govde;
  if (KY.yuk === "hata") govde = h("div", { "class": "bant hata", role: "alert", id: "ky-hata" }, KY.hata + " ", h("button", { "class": "btn kucuk", type: "button", id: "ky-yeniden", onclick: function () { KY.yuk = ""; ciz(); } }, "Tekrar dene"));
  else if (KY.yuk !== "hazir" || !KY.veri) govde = iskeletler(3);
  else {
    var v = KY.veri, sat = (v.kaynaklar || []).map(function (x) { return [String(x.kaynak), x.kayit | 0, x.odenmis | 0]; });
    var ks = v.kaynaksiz || { kayit: 0, odenmis: 0 }, top = v.toplam || { kayit: 0, odenmis: 0 };
    if ((ks.kayit | 0) > 0) sat.push(["(kaynaksız)", ks.kayit | 0, ks.odenmis | 0]);
    if (!(top.kayit | 0)) govde = h("p", { "class": "muted", id: "ky-bos" }, "Bu dönemde yeni kayıt yok.");
    else govde = [h("div", { "class": "tablo-kap" }, h("table", { "class": "onizle ky-tablo", id: "ky-tablo" },
        h("thead", null, h("tr", null, h("th", { scope: "col" }, "Kaynak"), h("th", { scope: "col", "class": "sayi" }, "Kayıt"), h("th", { scope: "col", "class": "sayi" }, "Ödenmiş"), h("th", { scope: "col", "class": "sayi" }, "Oran"))),
        h("tbody", null, sat.map(function (x) { return h("tr", { "data-kaynak": x[0] }, h("td", { "class": "mono ky-ad" }, x[0]), h("td", { "class": "sayi" }, String(x[1])), h("td", { "class": "sayi" }, String(x[2])), h("td", { "class": "sayi muted" }, kyOran(x[1], x[2]))); })),
        h("tfoot", null, h("tr", { id: "ky-toplam" }, h("th", { scope: "row" }, "Toplam"), h("td", { "class": "sayi" }, String(top.kayit | 0)), h("td", { "class": "sayi" }, String(top.odenmis | 0)), h("td", { "class": "sayi muted" }, kyOran(top.kayit | 0, top.odenmis | 0)))))),
      h("p", { "class": "muted ky-not" }, "Dönem başlangıcı: " + (v.baslangic ? MR.trTarih(String(v.baslangic).slice(0, 10)) : "—") + ". Ödenmiş: o hesaplardan işlenmiş ödemesi olanlar. Yalnız sayılar; kişi bilgisi yok.")];
  }
  return [bas, h("section", { "class": "kart yigin ky-kart" }, h("div", { "class": "gb-d-ust" }, geri), suz, govde), KY.yuk === "hazir" ? kyHuni() : null];
}
function ekranYonetici() {
  var Y = T.yon || (T.yon = { yuk: "yukleniyor", liste: [], eslesmeyen: [], testler: [], sec: {}, denetim: [], hata: "", onay: "", son: "", sonHata: false });
  if (Y.yuk === "yukleniyor" && !Y.istendi) yonYukle();
  var icerik;
  if (Y.yuk === "yukleniyor") icerik = iskeletler(2);
  else if (Y.yuk === "hata") icerik = h("div", { "class": "bant hata", role: "alert" }, Y.hata, " ", h("button", { "class": "btn kucuk", type: "button", onclick: function () { Y.istendi = false; Y.yuk = "yukleniyor"; ciz(); } }, "Yeniden dene"));
  else icerik = [
    !Y.liste.length ? h("p", { "class": "muted", id: "yon-bos" }, "Bekleyen ödeme kaydı bulunmuyor.") : h("div", { "class": "tablo-kap" }, h("table", { "class": "onizle", id: "yon-tablo" }, h("thead", null, h("tr", null, ["Referans", "E-posta", "Plan", "Tutar", "Tarih", "İşlem"].map(function (t) { return h("th", { scope: "col" }, t); }))),
      h("tbody", null, Y.liste.map(function (b) {
        var soruyor = Y.onay === b.referans;
        return h("tr", { "data-ref": b.referans }, h("td", { "class": "mono" }, b.referans), h("td", null, b.eposta), h("td", null, MR.PAKETLER[b.plan].ad), h("td", { "class": "mono" }, tl(b.tutar)), h("td", { "class": "mono" }, MR.trTarih(String(b.olusturma).slice(0, 10))),
          h("td", null, soruyor ? h("span", { "class": "yatay" }, h("button", { "class": "btn kucuk ana", type: "button", "data-onay": b.referans, "aria-label": b.referans + " için ödemenin geldiğini onayla", onclick: function () { isaretle(b.referans, null); } }, "Evet, işaretle"), h("button", { "class": "btn kucuk", type: "button", onclick: function () { Y.onay = ""; T.odak = ["data-isaret", b.referans]; ciz(); } }, "Vazgeç"))
            : h("button", { "class": "btn kucuk", type: "button", "data-isaret": b.referans, "aria-label": b.referans + " için ödeme geldi olarak işaretle", onclick: function () { Y.onay = b.referans; T.odak = ["data-onay", b.referans]; ciz(); } }, "Ödeme geldi")));
      })))),
    h("div", { "class": "yigin", id: "yon-eslesmeyen" }, h("h3", null, "Eşleşmeyen siparişler"), T.yon.kupon ? h("p", { "class": "muted", id: "yon-kupon" }, "Erken kayıt kuponu kullanımı: ", h("b", { "class": "mono" }, T.yon.kupon.a + " / " + T.yon.kupon.t), T.yon.kupon.doldu ? " · kota doldu" : (T.yon.kupon.uyari ? " · kota dolmak üzere" : "")) : null, h("p", { "class": "muted" }, "Shopier'den gelip hiçbir üyeyle eşleşmeyen siparişler. Hangi hesaba ait olduğunu seçin; süre ancak eşleştirince uzar."),
      !Y.eslesmeyen.length ? h("p", { "class": "muted", id: "yon-esles-bos" }, "Eşleşmeyen sipariş yok.") : Y.eslesmeyen.map(siparisSatir)),
    (Y.testler && Y.testler.length) ? h("div", { "class": "yigin", id: "yon-testler" }, h("h3", null, "Shopier test bildirimleri"), h("p", { "class": "muted" }, "Test bildirimleri üyelik süresini uzatmaz."),
      h("ul", { "class": "yigin", style: "gap:4px" }, Y.testler.map(function (x) { return h("li", { "class": "muted" }, "Sipariş " + String(x.siparis_no || "") + " · " + trZaman(x.zaman) + " · ürün " + String(x.urun_id || "") + " · " + tl(x.tutar)); }))) : null,
    (Y.gecis && Y.gecis.length) ? h("div", { "class": "yigin", id: "yon-gecis" }, h("h3", null, "Fiyat geçişi yaklaşanlar"), h("p", { "class": "muted" }, "Erken kayıt süresi 30 gün içinde dolacak üyeler."),
      h("ul", { "class": "yigin", style: "gap:4px" }, Y.gecis.map(function (x) { return h("li", { "class": "muted" }, String(x.eposta) + " · " + MR.trTarih(String(x.gecis_tarihi).slice(0, 10)) + " · " + tl(x.tutar_once) + " → " + tl(x.tutar_sonra) + (x.iptal_edildi ? " · iptal edildi" : "")); }))) : null,
    Y.denetim.length ? h("div", { "class": "yigin", id: "yon-denetim" }, h("h3", null, "Son işlemler"), h("ul", { "class": "yigin", style: "gap:4px" }, Y.denetim.slice(0, 5).map(function (d) { return h("li", { "class": "muted" }, trZaman(d.zaman) + " · " + d.referans + " · " + d.eposta + " · " + d.islem); }))) : null];
  return [baslik("Yönetici paneli", "Eşleşmeyen Shopier siparişlerini hesaba bağlayın.", h("span", { "class": "chip uyari" }, "Yalnız yönetici görünümü")),
    h("div", { "class": "bant bilgi", role: "note" }, "Eşleştirme üyeliği bir dönem (bir ay) uzatır. Hesap hâlâ aktifse kalan günün üstüne eklenir; süre dolmuşsa ya da ilk ödemeyse bugünden başlar. Alıcı e-postaları maskeli gösterilir."),
    Y.son ? h("div", { "class": "bant" + (Y.sonHata ? " hata" : ""), role: Y.sonHata ? "alert" : "status", id: "yon-son" }, Y.son) : null,
    h("section", { "class": "kart yatay ky-kisayol" }, h("div", null, h("h3", null, "Kayıt kaynakları"), h("span", { "class": "muted" }, "Hangi bağlantıdan kaç hesap açıldı, kaçı ödedi.")), h("a", { "class": "btn", href: "#/kaynaklar", id: "yon-kaynaklar" }, "Kaynakları aç")),
    h("section", { "class": "kart yigin" }, kartB("Siparişler ve ödemeler"), icerik)];
}
function trZaman(iso) {
  var t = String(iso || ""); if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(t)) return t;
  try {
    var d = new Date(/(Z|[+-]\d{2}:?\d{2})$/.test(t) ? t : t + "Z"); if (isNaN(d.getTime())) return t;
    var o = {}; new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d).forEach(function (x) { o[x.type] = x.value; });
    return o.day + "." + o.month + "." + o.year + " " + o.hour + ":" + o.minute;
  } catch (e) { return t; }
}
function kuponSayac(r) {
  var k = r && (r.kupon_kullanim || r.kupon), a = k && typeof k === "object" ? (k.kullanilan != null ? k.kullanilan : k.kullanim) : (r && r.kupon_kullanilan), t = k && typeof k === "object" ? (k.toplam != null ? k.toplam : k.limit) : (r && (r.kupon_limit != null ? r.kupon_limit : r.kupon_toplam));
  return (typeof a === "number" && typeof t === "number" && t > 0) ? { a: a, t: t, uyari: !!(k && k.uyari), doldu: !!(k && k.doldu) } : null;
}
function siparisSatir(x) {
  var Y = T.yon, id = String(x.odeme_id), S0 = Y.sec[id] || (Y.sec[id] = { hesap: "", yaz: "", plan: PLAN_ANAHTARLAR.indexOf(x.plan) >= 0 ? x.plan : "", onay: false, kupon: false, yuk: false });
  var secenek = [h("option", { value: "" }, "Hesap seçin")];
  var goruldu = {};
  function ekle(e, etiket) { if (!e || goruldu[e]) return; goruldu[e] = 1; secenek.push(h("option", { value: e }, etiket + MR.epostaMaske(e))); }
  ekle(x.oneri_uye_eposta, "Önerilen: "); Y.liste.forEach(function (b) { ekle(b.eposta, "Bekleyen: "); });
  secenek.push(h("option", { value: "__yaz" }, "Başka e-posta yaz"));
  var secili = S0.hesap || "", eposta = secili === "__yaz" ? S0.yaz.trim() : secili;
  var hesapSec = h("select", { id: "esles-hesap-" + id, "aria-label": id + " için hesap seç", onchange: function (e) { S0.hesap = e.target.value; S0.onay = false; ciz(); } }, secenek);
  hesapSec.value = secili;
  var planSec = h("select", { id: "esles-plan-" + id, "aria-label": id + " için plan seç", onchange: function (e) { S0.plan = e.target.value; S0.onay = false; } }, [h("option", { value: "" }, "Plan seçin")].concat(PLAN_ANAHTARLAR.map(function (k) { return h("option", { value: k }, MR.PAKETLER[k].ad); })));
  planSec.value = S0.plan;
  function guncel() { return S0.hesap === "__yaz" ? S0.yaz.trim() : S0.hesap; }
  return h("div", { "class": "sip-kart", "data-odeme": id },
    h("div", { "class": "sip-ust" }, h("b", { "class": "mono" }, "Sipariş " + String(x.siparis_no || id)), h("span", { "class": "chip uyari" }, MR.ESLESME_NEDEN[x.neden] || "Eşleşmedi")),
    h("div", { "class": "muted" }, "Ürün " + String(x.urun_id || "-") + " · " + tl(x.tutar) + " · " + trZaman(x.zaman)),
    h("div", { "class": "muted" }, "Alıcı: " + (MR.epostaMaske(x.eposta || x.alici_eposta) || "-")),
    x.neden === "kupon_yetkisiz" ? h("div", { "class": "onay" }, h("label", { "class": "onay-satir", "for": "kupon-asma-" + id }, h("input", { type: "checkbox", id: "kupon-asma-" + id, checked: S0.kupon, onchange: function (e) { S0.kupon = !!e.target.checked; S0.onay = false; ciz(); } }), h("span", null, "Kupon kuralını aş: bu hesabın erken kayıt hakkı yok ya da 12 ay doldu. 399 TL siparişi yine de kabul ediyorum."))) : null,
    h("div", { "class": "sip-form" }, hesapSec,
      secili === "__yaz" ? h("input", { type: "email", id: "esles-yaz-" + id, "aria-label": id + " için hesap e-postası", autocomplete: "off", value: S0.yaz, oninput: function (e) { S0.yaz = e.target.value; S0.onay = false; } }) : null, planSec,
      S0.onay ? h("span", { "class": "yatay" }, h("button", { "class": "btn kucuk ana", type: "button", "data-esles-onay": id, disabled: S0.yuk ? true : null, "aria-label": id + " siparişini " + MR.epostaMaske(eposta) + " hesabına bağla", onclick: function () { siparisEslestir(id, guncel(), S0.plan, x.neden === "kupon_yetkisiz" && S0.kupon); } }, S0.yuk ? "Bağlanıyor…" : "Evet, " + MR.PAKETLER[S0.plan].ad + " için bağla"),
          h("button", { "class": "btn kucuk", type: "button", onclick: function () { S0.onay = false; ciz(); } }, "Vazgeç"))
        : h("button", { "class": "btn kucuk", type: "button", "data-esles": id, onclick: function () {
            var ep = guncel(); if (!ep || !MR.epostaGecerli(ep) || !S0.plan) { Y.son = !ep ? "Önce bir hesap seçin." : !MR.epostaGecerli(ep) ? "Geçerli bir e-posta yazın." : "Önce bir plan seçin."; Y.sonHata = true; ciz(); return; }
            if (x.neden === "kupon_yetkisiz" && !S0.kupon) { Y.son = "Kupon kuralını aşmak için kutuyu işaretleyin."; Y.sonHata = true; ciz(); return; }
            Y.son = ""; S0.onay = true; ciz(); } }, "Eşleştir")));
}
function siparisEslestir(id, eposta, plan, onayKupon) {
  var Y = T.yon, S0 = Y.sec[id]; if (S0.yuk) return; S0.yuk = true; ciz();
  API.yoneticiSiparisEslestir(id, eposta, plan, onayKupon === true).then(function (r) { Y.son = "Sipariş eşleştirildi: " + MR.epostaMaske(r.eposta || eposta) + " için yeni bitiş " + MR.trTarih(String(r.bitis).slice(0, 10)) + "."; Y.sonHata = false; delete Y.sec[id]; bildir("Sipariş eşleştirildi"); Y.istendi = false; Y.yuk = "yukleniyor"; benYenile(function () { ciz(); }); },
    function (e) { S0.yuk = false; S0.onay = false; Y.son = e && e.hata === "uye_yok" ? "Bu e-postayla bir üye bulunamadı." : e && e.hata === "zaten_islendi" ? "Bu sipariş zaten işlenmiş." : e && e.hata === "gecersiz_plan" ? "Plan geçersiz." : e && e.hata === "kupon_onayi_gerekli" ? "Bu sipariş kupon kuralına uymuyor; kupon kuralını aşmayı onaylayın." : ((e && e.mesaj) || "Eşleştirilemedi"); Y.sonHata = true; ciz(); });
}
function isaretle(ref, odemeId) {
  var Y = T.yon; Y.onay = "";
  API.yoneticiOdemeIsaretle(ref, odemeId || null).then(function (r) { Y.son = ref + " işaretlendi: " + r.eposta + " için yeni bitiş " + MR.trTarih(r.bitis) + "."; Y.sonHata = false; bildir("Ödeme işaretlendi"); Y.istendi = false; Y.yuk = "yukleniyor"; benYenile(function () { ciz(); }); },
    function (e) { Y.son = (e && e.mesaj) || "İşaretlenemedi"; Y.sonHata = true; ciz(); });
}


/* ---- yönlendirme ve açılış ---- */
var PLAN_DEPO = "mr.plan.sec";
function planGecerli(x) { return typeof x === "string" && PLAN_ANAHTARLAR.indexOf(x) >= 0 ? x : ""; }
function secPlanYaz(x) { x = planGecerli(x); if (!x) return; T.secPlan = x; try { g.sessionStorage.setItem(PLAN_DEPO, x); } catch (e) {} }
function secPlan() { var x = planGecerli(T.secPlan); if (x) return x; try { x = planGecerli(g.sessionStorage.getItem(PLAN_DEPO)); } catch (e) { x = ""; } return x; }
var KAYNAK_DEPO = "mr.kaynak";
function kaynakGecerli(x) { x = typeof x === "string" ? x.toLowerCase() : ""; return /^[a-z0-9-]{1,40}$/.test(x) ? x : ""; }
function kaynakYaz(x) { x = kaynakGecerli(x); if (!x) return; try { g.sessionStorage.setItem(KAYNAK_DEPO, x); } catch (e) { T.kaynak = x; } }
function kaynakOku() { var x = ""; try { x = kaynakGecerli(g.sessionStorage.getItem(KAYNAK_DEPO)); } catch (e) { x = ""; } return x || kaynakGecerli(T.kaynak); }
function kaynakAdresten() { try { var m = /(?:^|[?&])kaynak=([^&#]*)/.exec(String((g.location && g.location.search) || "")); if (m) kaynakYaz(decodeURIComponent(m[1])); } catch (e) { /* bozuk kodlama: yok say */ } }
function kaynakTemizle() { T.kaynak = ""; try { g.sessionStorage.removeItem(KAYNAK_DEPO); } catch (e) {} }
function secPlanTemizle() { T.secPlan = ""; try { g.sessionStorage.removeItem(PLAN_DEPO); } catch (e) {} }
function rotaOku() {
  var hs = String(g.location.hash || ""), qi = hs.indexOf("?");
  if (qi >= 0) { var sorgu = hs.slice(qi + 1).replace(/\?/g, "&"), m = /(?:^|&)plan=([a-z]+)(?:&|$)/.exec(sorgu); if (m) secPlanYaz(m[1]); var mk = /(?:^|&)kaynak=([A-Za-z0-9-]{1,40})(?:&|$)/.exec(sorgu); if (mk) kaynakYaz(mk[1]); hs = hs.slice(0, qi); }
  var p = hs.replace(/^#\/?/, "").split("/"); return [p[0] || "", p[1] || ""];
}
function odakAnahtari() { var e = doc.activeElement; if (!e || e === doc.body || !e.getAttribute) return null; var k = ["id", "data-iptal", "data-iptal-onay", "data-kaldir", "data-satin"]; for (var i = 0; i < k.length; i++) { var v = e.getAttribute(k[i]); if (v) return [k[i], v]; } return null; }
function odakGeri(a) { if (!a || !ANA || !ANA.querySelectorAll) return; var l = ANA.querySelectorAll("[" + a[0] + "]"); for (var i = 0; i < l.length; i++) if (l[i].getAttribute(a[0]) === a[1]) { if (l[i].focus) l[i].focus(); return; } }
function ciz() {
  var oncekiOdak = odakAnahtari(), onceRota = T.rota[0], onceAlt = T.rota[1];
  T.rota = rotaOku(); var r = T.rota, ic;
  if (T.cekmece && r[0] !== onceRota) cekKapat(true); /* sayfa değişince ayrıntı çekmecesi açık kalmaz */
  if (!(r[0] === "ayarlar" && r[1] === "anahtarlar")) { T.yeniAnahtar = null; T.iptalId = ""; }
  if (T.benYuk !== "hazir") { APP.setAttribute("data-auth", "0"); koy(ANA, h("div", { "class": "icerik" }, iskeletler(3))); yanCiz(); ustCiz(); return; }
  if (r[0] !== onceRota) { if (r[0] === "geri-bildirim") GB.yuk = ""; if (r[0] === "geri-bildirimler") { YG.yuk = ""; YG.dYuk = ""; } }
  var yon = rotaIzni(r[0]); if (yon !== null) { g.location.hash = "#/" + yon; T.rota = rotaOku(); r = T.rota; }
  APP.setAttribute("data-auth", (r[0] === "giris" || r[0] === "kayit" || r[0] === "sifremi-unuttum" || r[0] === "sifre-sifirla" || r[0] === "sifre-belirle") ? "1" : "0");
  if (r[0] === "kayit" && T.giris) { if (T.giris.mod !== "kayit") { T.giris.hata = ""; T.giris.kodu = ""; } T.giris.mod = "kayit"; } if (r[0] === "kayit" && !T.giris) { T.giris = GIRIS0(); T.giris.mod = "kayit"; } if (r[0] === "giris" || r[0] === "kayit") ic = ekranGiris(); else if (r[0] === "sifremi-unuttum") ic = ekranSifremiUnuttum(); else if (r[0] === "sifre-sifirla") ic = ekranSifreSifirla(r[1]); else if (r[0] === "sifre-belirle") ic = ekranSifreBelirle(r[1]); else if (r[0] === "odeme" || r[0] === "plan") ic = ekranPlan(); else if (r[0] === "hesap") ic = [].concat(ekranHesap(), sifreDegistirKart(), hesapSilKart()); else if (r[0] === "yonetici") ic = ekranYonetici(); else if (r[0] === "kaynaklar") ic = ekranKaynaklar(); else if (r[0] === "yeni") ic = ekranYeni(); else if (r[0] === "magazalar") ic = ekranMagazalar();
  else if (r[0] === "geri-bildirim") ic = ekranGeriBildirim(); else if (r[0] === "geri-bildirimler") ic = ekranGBYonetici(r[1]); else if (r[0] === "listeler") ic = ekranYakinda("Listeler", "Mağazaları listelere ayırıp saklama."); else if (r[0] === "alarmlar") ic = ekranYakinda("Alarmlar", "Süzgecinize uyan yeni mağazalar için alarm."); else if (r[0] === "disa-aktar") ic = ekranDisaAktar(); else if (r[0] === "ayarlar") ic = ekranAyarlar(r[1]); else if (r[0] === "mcp") ic = ekranMcp(); else { r[0] = ""; ic = ekranGenel(); }
  var sayfaDegisti = r[0] !== onceRota || (r[0] === "ayarlar" && r[1] !== onceAlt);
  koy(ANA, h("div", { "class": "icerik" + (sayfaDegisti && onceRota ? " sayfa-gir" : "") }, ic));
  if (T.panelGecis && APP.getAttribute("data-auth") === "0") { T.panelGecis = false; APP.className = "app panel-giren"; g.setTimeout(function () { APP.className = "app"; }, 400); }
  var gc = gecisAktif(); if (gc && gc.y) kartYukGecis(gc.y);
  yanCiz(); ustCiz(); kabukDurum(); sayacBaslat();
  var ayni = r[0] === onceRota && (r[0] === "ayarlar" || r[0] === "mcp" || r[0] === "yonetici" || r[0] === "kaynaklar" || r[0] === "geri-bildirim" || r[0] === "geri-bildirimler") && r[1] === onceAlt;
  if (T.odak) { var oz = T.odak; T.odak = null; odakGeri(oz); } else if (ayni && oncekiOdak) odakGeri(oncekiOdak);
}
function kabuk() {
  APP = h("div", { "class": "app", id: "app" });
  YAN = h("aside", { "class": "yan", id: "yan", "aria-label": "Kenar çubuğu" }); UST = h("header", { "class": "ust" }); ANA = h("main", { id: "ana", tabindex: "-1" });
  CEK = h("div", { id: "cek-kok" }); PAL = h("div", { id: "pal-kok" }); TOAST = h("div", { "class": "bildirim", role: "status", "aria-live": "polite" });
  ekle(APP, [YAN, h("div", { "class": "yan-ort", onclick: function () { T.menu = false; kabukDurum(); } }), h("div", { "class": "ana-kol" }, UST, ANA)]);
  koy(doc.getElementById("kok"), APP, CEK, PAL, TOAST);
}
function tusBas(e) {
  var k = e.key;
  if ((e.metaKey || e.ctrlKey) && (k === "k" || k === "K")) { if (e.preventDefault) e.preventDefault(); if (T.palet) paletKapat(); else paletAc(); return; }
  if (k === "Tab" && T.cekmece && !T.palet && doc.getElementById) { var ck = doc.getElementById("cekmece"); if (ck && ck.querySelectorAll) { var od = ck.querySelectorAll("a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex='-1'])"); if (od.length) { var ilk = od[0], son = od[od.length - 1], ae = doc.activeElement; if (e.shiftKey && (ae === ilk || !icinde(ae, "cekmece"))) { if (e.preventDefault) e.preventDefault(); son.focus(); } else if (!e.shiftKey && (ae === son || !icinde(ae, "cekmece"))) { if (e.preventDefault) e.preventDefault(); ilk.focus(); } } } return; }
  if (k === "Escape") { if (T.palet) paletKapat(); else if (T.cekmece) cekKapat(); else if (T.zil || T.kul) { T.zil = false; T.kul = false; ustCiz(); } else if (T.menu) { T.menu = false; kabukDurum(); } }
}
function disTik(e) { if ((T.zil || T.kul) && !icinde(e.target, "acilir-kap")) { T.zil = false; T.kul = false; ustCiz(); } }
function basla() {
  var tm = /^#t=([^&\s]+)/.exec(String(g.location.hash || "")), yol = String((g.location && g.location.pathname) || "");
  if (tm) g.location.hash = (/sifre-belirle/.test(yol) ? "#/sifre-belirle/" : /sifre-sifirla/.test(yol) ? "#/sifre-sifirla/" : "#/giris/") + tm[1];
  kaynakAdresten(); T.rota = rotaOku(); temaUygula(); kabuk(); kabukDurum();
  var atla = doc.getElementById("atla");
  if (atla) atla.addEventListener("click", function (e) { if (e.preventDefault) e.preventDefault(); if (ANA && ANA.focus) ANA.focus({ preventScroll: true }); });
  g.addEventListener("hashchange", function () { ciz(); if (ANA.focus) ANA.focus({ preventScroll: true }); });
  doc.addEventListener("keydown", tusBas); doc.addEventListener("click", disTik);
  T.benYuk = "yukleniyor"; oturumYukle();
  doc.addEventListener("visibilitychange", yenGorunurluk); g.addEventListener("pagehide", yenDur); yenPlanla(YEN_ARA);
}
g.MRUI = { siteUrl: siteUrl, trZaman: trZaman, S: function () { return S; }, T: T, PN: function () { return PN; }, ciz: ciz, temaDegis: temaDegis, darDegis: darDegis, cekAc: cekAc, cekKapat: cekKapat, paletAc: paletAc, paletKapat: paletKapat, tusBas: tusBas, basla: basla };
if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", basla); else basla();
})(typeof window !== "undefined" ? window : globalThis);
