/* ---------- Arayüz: SaaS kabuğu ---------- */
(function (g) {
"use strict";
var MR = g.MR, doc = g.document;
var DEPO = MR.depoYap(), ANAHTAR = "mr.durum.v1";
var S = MR.durumTemizle(DEPO.al(ANAHTAR, null));
var T = { veri: [], yuk: "yukleniyor", sayfa: 1, rota: ["", ""], sec: [], cekmece: "", palet: false, paletQ: "", paletI: 0, zil: false, kul: false, menu: false, suzAcik: false, donem: 30, yeniAnahtar: null, iptalId: "", mcpSekme: "eklenti", tekPlat: "", yeniDurum: "", disaKap: "suzgec", taslakKural: null, denendi: false, mesaj: "", listeAd: "" };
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
var IKON = { panel: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z", radar: "M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l6-6", tablo: "M4 5h16v14H4zM4 10h16M10 10v9", grafik: "M4 19V5M4 19h16M8 15l3-4 3 3 5-7", arac: "M14 6l4 4-8 8H6v-4zM13 7l4 4", liste: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01", zil: "M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 19a2 2 0 0 0 4 0", indir: "M12 4v11M7 11l5 5 5-5M5 20h14", ayar: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 8.5 4 8l-1 3 2 1v1l-2 1 1 3 2-.5 1.5 1.5-.5 2 3 1 1-2h2l1 2 3-1-.5-2L18 16l2 .5 1-3-2-1z", kisi: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 20c1-4 4-6 8-6s7 2 8 6", ara: "M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14M20 20l-4-4", ay: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5", menu: "M4 7h16M4 12h16M4 17h16", kapat: "M6 6l12 12M18 6L6 18", yildiz: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z", arti: "M12 5v14M5 12h14", sil: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13", tik: "M5 12.5l4.5 4.5L19 7", geri: "M15 5l-7 7 7 7", sol: "M14 6l-6 6 6 6M19 6l-6 6 6 6", suz: "M4 6h16M7 12h10M10 18h4", ok: "M9 5l7 7-7 7", yukari: "M6 15l6-6 6 6", asagi: "M6 9l6 6 6-6", mcp: "M8 3v5M16 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3", kopya: "M9 9h11v11H9zM5 15V4h11", komut: "M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z" };
function ikon(ad, cls) { var s = sv("svg", { viewBox: "0 0 24 24", "class": "ic" + (cls ? " " + cls : ""), "aria-hidden": "true" }); s.appendChild(sv("path", { d: IKON[ad] || IKON.tik })); return s; }
function secici(id, etiket, secenekler, deger, degis, bos) {
  var s = h("select", { id: id, onchange: function (e) { degis(e.target.value); } });
  if (bos) s.appendChild(h("option", { value: "" }, bos));
  secenekler.forEach(function (o) { var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; s.appendChild(h("option", { value: v }, t)); });
  s.value = deger; return h("label", { "class": "alan", "for": id }, etiket, s);
}
function bildir(m) { T.mesaj = m; if (TOAST) { TOAST.textContent = m; g.setTimeout(function () { if (T.mesaj === m) { T.mesaj = ""; TOAST.textContent = ""; } }, 3200); } }
function paket() { return MR.PAKETLER[S.paket]; }
function magaza(id) { for (var i = 0; i < T.veri.length; i++) if (T.veri[i].id === id) return T.veri[i]; return null; }
function favMi(id) { return S.fav.indexOf(id) >= 0; }
function favDegis(id) { var i = S.fav.indexOf(id); if (i >= 0) S.fav.splice(i, 1); else S.fav.push(id); kaydet(); }
function git(r) { g.location.hash = "#/" + r; }
function icinde(el, cls) { while (el) { if (el.className && (" " + el.className + " ").indexOf(" " + cls + " ") >= 0) return true; el = el.parentNode; } return false; }
function etiketTr(iso) { var p = iso.split("-"); return p[2] + "." + p[1]; }

/* ---- tema ---- */
var TEMA_AD = { oto: "Otomatik", acik: "Açık", koyu: "Koyu" };
function temaUygula() { var r = doc.documentElement; if (S.tema === "acik") r.setAttribute("data-theme", "light"); else if (S.tema === "koyu") r.setAttribute("data-theme", "dark"); else r.removeAttribute("data-theme"); }
function temaDegis() { S.tema = S.tema === "oto" ? "acik" : S.tema === "acik" ? "koyu" : "oto"; kaydet(); temaUygula(); ustCiz(); if (T.rota[0] === "ayarlar") ciz(); }
function darDegis() { S.dar = !S.dar; kaydet(); kabukDurum(); yanCiz(); }

/* ---- ortak bileşenler ---- */
function durumChip(m) { return h("span", { "class": "chip " + (m.durum === "yeni" ? "yeni" : m.durum === "olasi" ? "olasi" : "") }, MR.DURUMLAR[m.durum]); }
function grupChip(m) { return h("span", { "class": "chip " + (m.grup === "acik" ? "kurumsal" : "uyari") }, MR.GRUPLAR[m.grup]); }
function ornekChip() { return h("span", { "class": "chip uyari" }, "Örnek veri"); }
function bosKutu(b, m, e) { return h("div", { "class": "kart bos", role: "status" }, h("h2", null, b), h("p", null, m), e || null); }
function iskeletler(n) { var a = []; for (var i = 0; i < n; i++) a.push(h("div", { "class": "iskelet" })); return h("div", { role: "status", "aria-label": "Yükleniyor" }, a); }
function hataKutu() { return h("div", { "class": "kart bos", role: "alert" }, h("h2", null, "Mağaza verisi yüklenemedi"), h("p", null, "Bağlantı ya da veri kaynağı hatası olabilir. Bir süre sonra yeniden deneyin."), h("button", { "class": "btn ana", type: "button", onclick: yukle }, "Yeniden dene")); }
function baslik(b, a, sag) { return h("div", { "class": "sayfa-baslik" }, h("div", null, h("h1", null, b), a ? h("p", null, a) : null), sag || null); }
function kartBas(b, sag) { return h("h2", null, h("span", null, b), sag || ornekChip()); }
function kvkkBant() { return h("div", { "class": "bant bilgi kvkk" }, MR.KVKK); }
function degisimEl(d, birim) {
  if (d == null) return h("span", { "class": "degisim sabit" }, "karşılaştırma yok");
  var yon = d > 0 ? "art" : d < 0 ? "azal" : "sabit";
  return h("span", { "class": "degisim " + yon }, (d > 0 ? "↑ +" : d < 0 ? "↓ " : "→ ") + d + (birim || "%"));
}
function spark(v) {
  var w = 96, hh = 30, mx = Math.max(1, Math.max.apply(null, v)), n = v.length, p = v.map(function (x, i) { return [Math.round(i * (w - 4) / (n - 1) + 2), Math.round(hh - 3 - (hh - 6) * x / mx)]; });
  var d = p.map(function (q, i) { return (i ? "L" : "M") + q[0] + " " + q[1]; }).join("");
  return sv("svg", { viewBox: "0 0 " + w + " " + hh, "class": "spark", "aria-hidden": "true" }, sv("path", { "class": "alan", d: d + "L" + (w - 2) + " " + hh + "L2 " + hh + "Z" }), sv("path", { d: d }));
}
function kpiKart(et, sayi, d, birim, s, not) {
  return h("div", { "class": "kart kpi", "data-kpi": et }, h("span", { "class": "etiket" }, et), h("span", { "class": "sayi mono" }, sayi == null ? "—" : String(sayi)),
    h("div", { "class": "alt" }, not ? h("span", { "class": "degisim sabit" }, not) : degisimEl(d, birim), spark(s)));
}
function barGrafik(seri, etik, ad) {
  var W = 600, H = 190, L = 30, B = 24, U = 10, n = seri.length, mx = Math.max(1, Math.max.apply(null, seri)), bw = (W - L) / n, toplam = MR.topla(seri);
  var s = sv("svg", { viewBox: "0 0 " + W + " " + H, "class": "grafik", role: "img", "aria-label": ad + ": toplam " + toplam + " mağaza, en yüksek günlük " + mx });
  [0, .5, 1].forEach(function (f) { var y = Math.round(H - B - (H - B - U) * f); s.appendChild(sv("line", { "class": "cizgi", x1: L, x2: W, y1: y, y2: y })); s.appendChild(sv("text", { x: 0, y: y + 4 }, String(Math.round(mx * f)))); });
  seri.forEach(function (v, i) { var bh = Math.round((H - B - U) * v / mx); s.appendChild(sv("rect", { "class": "bar", x: (L + i * bw + bw * .14).toFixed(1), width: (bw * .72).toFixed(1), y: H - B - bh, height: bh, rx: 2 }, sv("title", null, etik[i] + ": " + v + " mağaza"))); });
  [0, Math.floor((n - 1) / 2), n - 1].forEach(function (i) { s.appendChild(sv("text", { x: Math.round(L + i * bw), y: H - 6, "text-anchor": i === 0 ? "start" : i === n - 1 ? "end" : "middle" }, etik[i])); });
  return s;
}
function etiketler(n) { var a = []; for (var i = n - 1; i >= 0; i--) { var d = new Date("2026-12-16T00:00:00Z"); d.setUTCDate(d.getUTCDate() - i); a.push(etiketTr(d.toISOString().slice(0, 10))); } return a; }
function hbListe(ogeler, toplam, mod) {
  var mx = Math.max(1, Math.max.apply(null, ogeler.map(function (o) { return o.n; })));
  return h("div", { "class": "hb" }, ogeler.map(function (o) { var pct = mod === "oran" ? o.oran : Math.round(o.n / Math.max(1, toplam) * 100);
    return h("div", { "class": "hb-satir" }, h("span", null, o.ad), h("span", { "class": "hb-cubuk", role: "img", "aria-label": o.ad + " yüzde " + pct }, h("i", { style: "width:" + (mod === "oran" ? o.oran : Math.round(o.n / mx * 100)) + "%" })), h("span", { "class": "mono muted" }, mod === "oran" ? "%" + o.oran + " (" + o.n + ")" : o.n + " · %" + pct)); }));
}
function yigilBar(parcalar, toplam) {
  var renk = ["var(--c2)", "var(--c3)", "var(--c4)"];
  return h("div", null, h("div", { "class": "yigil", role: "img", "aria-label": parcalar.map(function (p) { return p[0] + " " + p[1]; }).join(", ") }, parcalar.map(function (p, i) { return h("i", { style: "width:" + (toplam ? Math.round(p[1] / toplam * 100) : 0) + "%;background:" + renk[i] }); })),
    h("div", { "class": "yatay", style: "margin-top:8px" }, parcalar.map(function (p, i) { return h("span", { "class": "muted", style: "font-size:13px" }, h("i", { style: "display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;background:" + renk[i] }), p[0] + ": " + p[1] + (toplam ? " (%" + Math.round(p[1] / toplam * 100) + ")" : "")); })));
}

/* ---- menü ---- */
function okunmamisSay() { return T.veri.length ? MR.bildirimler(T.veri, S.kurallar, 14).filter(function (b) { return S.okundu.indexOf(b.id) < 0; }).length : 0; }
function menuGruplari() {
  var b7 = T.veri.length ? MR.pencere(T.veri, 0, 6).length : 0;
  return [{ g: "Radar", o: [{ r: "", ad: "Genel Bakış", ik: "panel" }, { r: "yeni", ad: "Yeni Mağazalar", ik: "radar", rz: b7, v: true }, { r: "magazalar", ad: "Mağazalar", ik: "tablo", rz: T.veri.length }] },
    { g: "Analiz", o: [{ r: "pazar", ad: "Pazar Analizi", ik: "grafik" }, { r: "teknoloji", ad: "Teknoloji Takibi", ik: "arac" }] },
    { g: "Çalışma", o: [{ r: "listeler", ad: "Listeler", ik: "liste", rz: S.listeler.length + (S.fav.length ? 1 : 0) }, { r: "alarmlar", ad: "Alarmlar", ik: "zil", rz: okunmamisSay(), v: true }, { r: "disa-aktar", ad: "Dışa Aktar", ik: "indir" }] },
    { g: "Entegrasyon", o: [{ r: "mcp", ad: "MCP / Yapay zekâ", ik: "mcp" }] },
    { g: "Hesap", o: [{ r: "ayarlar", ad: "Ayarlar", ik: "ayar" }] }];
}
function menuDuz() { var o = []; menuGruplari().forEach(function (x) { x.o.forEach(function (i) { o.push(i); }); }); return o; }
function kabukDurum() { APP.setAttribute("data-dar", S.dar ? "1" : "0"); APP.setAttribute("data-menu", T.menu ? "1" : "0"); }
function yanCiz() {
  var cur = T.rota[0], p = paket();
  koy(YAN, 
    h("div", { "class": "yan-ust" }, h("button", { "class": "logo", type: "button", style: "border:0", "aria-label": S.dar ? "Menüyü genişlet" : "Mağaza Radarı", title: S.dar ? "Menüyü genişlet" : "", onclick: function () { if (S.dar) darDegis(); } }, "M"),
      h("div", { "class": "calisma" }, h("b", null, "Örnek Çalışma Alanı"), h("span", null, "Mağaza Radarı")),
      h("button", { "class": "ikon-btn daralt", type: "button", id: "daralt", "aria-label": "Menüyü daralt", title: "Menüyü daralt", onclick: darDegis }, ikon("sol")),
      h("button", { "class": "ikon-btn menu-ac", type: "button", "aria-label": "Menüyü kapat", onclick: function () { T.menu = false; kabukDurum(); } }, ikon("kapat"))),
    h("nav", { "class": "menu", "aria-label": "Ana gezinme" }, menuGruplari().map(function (gr) {
      return h("div", null, h("div", { "class": "grup-ad" }, gr.g), gr.o.map(function (o) {
        return h("a", { href: "#/" + o.r, title: S.dar ? o.ad : null, "aria-current": cur === o.r ? "page" : null, onclick: function () { T.menu = false; kabukDurum(); } }, ikon(o.ik), h("span", { "class": "ad" }, o.ad), o.rz ? h("span", { "class": "rozet" + (o.v && o.r === "alarmlar" ? " vurgu" : ""), "aria-label": o.rz + " adet" }, String(o.rz)) : null);
      }));
    })),
    h("div", { "class": "yan-alt yan-kul" },
      h("div", { "class": "cubuk-kap" }, h("div", { "class": "yatay", style: "justify-content:space-between" }, h("b", { style: "color:var(--ink)" }, p.ad + " paketi"), h("span", { "class": "mono" }, S.kurallar.length + " / " + p.kural + " alarm")), h("div", { "class": "cubuk", role: "img", "aria-label": "Alarm kuralı kullanımı " + S.kurallar.length + " / " + p.kural }, h("i", { style: "width:" + Math.min(100, Math.round(S.kurallar.length / p.kural * 100)) + "%" }))),
      h("div", { "class": "kul-kart" }, h("span", { "class": "avatar", "aria-hidden": "true" }, "ÖK"), h("span", { "class": "kul-metin" }, h("b", null, S.hesapAd), h("span", null, "Örnek hesap")))));
}
function ustCiz() {
  var cur = T.rota[0], ad = (menuDuz().filter(function (o) { return o.r === cur; })[0] || { ad: "Genel Bakış" }).ad, ok = okunmamisSay();
  var bil = T.veri.length ? MR.bildirimler(T.veri, S.kurallar, 14).slice(0, 5) : [];
  koy(UST, 
    h("button", { "class": "ikon-btn menu-ac", type: "button", id: "menu-ac", "aria-label": "Menüyü aç", "aria-expanded": String(T.menu), onclick: function () { T.menu = !T.menu; kabukDurum(); } }, ikon("menu")),
    h("nav", { "class": "kirinti", "aria-label": "Konum" }, h("span", null, "Örnek Çalışma Alanı"), h("span", { "class": "ayr" }, "/"), h("b", { id: "kirinti-son" }, ad)),
    h("button", { "class": "ara-dugme", type: "button", id: "ara-ac", onclick: paletAc, "aria-label": "Ara ve komut paleti, kısayol Ctrl veya Komut ile K" }, ikon("ara"), h("span", null, "Ara veya komut yaz"), h("kbd", null, "⌘K")),
    h("div", { "class": "acilir-kap" }, h("button", { "class": "ikon-btn", type: "button", id: "zil", "aria-label": "Bildirimler" + (ok ? ", " + ok + " okunmamış" : ""), "aria-expanded": String(T.zil), onclick: function () { T.zil = !T.zil; T.kul = false; ustCiz(); } }, ikon("zil"), ok ? h("span", { "class": "zil-say" }, String(ok)) : null),
      T.zil ? h("div", { "class": "acilir", id: "zil-panel", role: "dialog", "aria-label": "Bildirimler" }, h("h3", null, "Alarm eşleşmeleri"),
        bil.length ? bil.map(function (b) { return h("button", { "class": "oge", type: "button", onclick: function () { T.zil = false; okuIsaretle(b.id); cekAc(b.magaza.id); ustCiz(); } }, h("span", { "class": "nokta" + (S.okundu.indexOf(b.id) >= 0 ? " sessiz" : "") }), h("span", { style: "min-width:0;flex:1" }, h("b", null, b.magaza.ad), h("div", { "class": "muted", style: "font-size:13px" }, MR.kuralAdi(b.kural))), h("span", { "class": "muted mono" }, MR.trTarih(b.tarih))); }) : h("p", { "class": "muted", style: "padding:8px 10px" }, "Henüz eşleşme yok. Alarm kuralı ekleyince yeni mağazalar burada görünür."),
        h("a", { href: "#/alarmlar", onclick: function () { T.zil = false; } }, "Tüm alarmlar", ikon("ok"))) : null),
    h("button", { "class": "ikon-btn", type: "button", id: "tema-dugme", "aria-label": "Tema: " + TEMA_AD[S.tema] + ". Değiştirmek için basın", title: "Tema: " + TEMA_AD[S.tema], onclick: temaDegis }, ikon("ay")),
    h("div", { "class": "acilir-kap" }, h("button", { "class": "ikon-btn", type: "button", id: "kul-dugme", "aria-label": "Kullanıcı menüsü", "aria-expanded": String(T.kul), onclick: function () { T.kul = !T.kul; T.zil = false; ustCiz(); } }, h("span", { "class": "avatar", style: "width:30px;height:30px;font-size:13px" }, "ÖK")),
      T.kul ? h("div", { "class": "acilir", id: "kul-panel", role: "menu" }, h("h3", null, S.hesapAd),
        h("a", { href: "#/ayarlar", onclick: function () { T.kul = false; } }, ikon("ayar"), "Ayarlar ve paket"),
        h("button", { "class": "oge", type: "button", onclick: function () { T.kul = false; temaDegis(); } }, ikon("ay"), "Tema: " + TEMA_AD[S.tema]),
        h("button", { "class": "oge", type: "button", onclick: function () { T.kul = false; darDegis(); ustCiz(); } }, ikon("sol"), S.dar ? "Menüyü genişlet" : "Menüyü daralt")) : null));
}
function okuIsaretle(id) { if (S.okundu.indexOf(id) < 0) { S.okundu.push(id); kaydet(); } }

/* ---- satır ve tablo ---- */
function kanalMetni(m) { return m.kanallar.map(function (k) { return MR.KANALLAR[k.tur]; }).join(", "); }
function favDugme(id) {
  var b = h("button", { "class": "fav", type: "button", "aria-pressed": String(favMi(id)), "aria-label": favMi(id) ? "Favorilerden çıkar" : "Favorilere ekle", onclick: function (e) { e.stopPropagation(); favDegis(id); b.setAttribute("aria-pressed", String(favMi(id))); b.setAttribute("aria-label", favMi(id) ? "Favorilerden çıkar" : "Favorilere ekle"); bildir(favMi(id) ? "Favorilere eklendi" : "Favorilerden çıkarıldı"); yanCiz(); if (T.rota[0] === "listeler" && T.rota[1] === "fav") ciz(); } }, ikon("yildiz"));
  return b;
}
function secMi(id) { return T.sec.indexOf(id) >= 0; }
function secDegis(id) { var i = T.sec.indexOf(id); if (i >= 0) T.sec.splice(i, 1); else T.sec.push(id); }
function satirEl(m, o) {
  var sc = secMi(m.id);
  var el = h("div", { "class": "tr veri", role: "row", "data-id": m.id, "aria-selected": String(sc), onclick: function (e) { var t = e.target; while (t && t !== el) { if (t.tagName === "BUTTON" || t.tagName === "INPUT" || t.tagName === "A") return; t = t.parentNode; } cekAc(m.id); } },
    h("div", { "class": "sec", role: "cell" }, h("input", { type: "checkbox", checked: sc, "aria-label": m.ad + " seç", onclick: function (e) { e.stopPropagation(); }, onchange: function () { secDegis(m.id); o.yenile(); } })),
    h("div", { "class": "ana-hucre", role: "cell" }, h("button", { "class": "ad", type: "button", style: "border:0;background:none;padding:0;text-align:left;font:inherit;font-weight:700;color:var(--ink);cursor:pointer", onclick: function (e) { e.stopPropagation(); cekAc(m.id); } }, m.ad), h("div", { "class": "alan-adi mono" }, m.alan)),
    h("div", { "class": "meta" }, h("div", { role: "cell" }, m.platform), h("div", { role: "cell" }, m.kategori), h("div", { role: "cell" }, m.sehir), h("div", { role: "cell" }, grupChip(m)),
      h("div", { role: "cell" }, h("span", { "class": "mono" }, MR.trTarih(m.ilk_gorulme)), " ", durumChip(m)), h("div", { role: "cell", "class": "muted" }, kanalMetni(m))),
    favDugme(m.id));
  return el;
}
var KOLON = [["Mağaza", "ad", ["ad", "ad-"]], ["Altyapı", "platform", ["platform", "platform-"]], ["Kategori", "kategori", ["kategori", "kategori-"]], ["Şehir", "sehir", ["sehir", "sehir-"]], ["İletişim", "grup", ["grup", "grup-"]], ["İlk görülme", "tarih", ["yeni", "eski"]], ["Kanal türleri", null, null]];
function siralaTikla(par) { S.sira = S.sira === par[0] ? par[1] : par[0]; T.sayfa = 1; kaydet(); sonucCiz(); }
function goreli(iso) { var g = Math.round((Date.parse(MR.BUGUN) - Date.parse(iso)) / 864e5); return g <= 0 ? "bugün" : g < 7 ? g + " gün önce" : g < 30 ? Math.floor(g / 7) + " hafta önce" : Math.floor(g / 30) + " ay önce"; }
function kartEl(m) {
  return h("button", { "class": "mkart", type: "button", "data-id": m.id, "aria-haspopup": "dialog", "aria-label": m.ad + ", ayrıntıyı aç", onclick: function () { cekAc(m.id); } },
    h("span", { "class": "mkart-ust" }, h("span", { "class": "mkart-av", "aria-hidden": "true" }, m.ad.charAt(0).toLocaleUpperCase("tr")), h("span", { "class": "chip" }, m.platform)),
    h("b", { "class": "mkart-alan" }, m.alan), h("small", null, m.kategori + " · " + m.sehir),
    h("span", { "class": "mkart-alt" }, h("small", null, goreli(m.ilk_gorulme)), durumChip(m)));
}
function kartlar(ms) { return h("div", { "class": "mkartlar" }, ms.map(kartEl)); }
function tablo(ms, o) {
  var secIds = ms.map(function (m) { return m.id; }), hepsi = ms.length && secIds.every(secMi);
  var bas = h("div", { "class": "tr baslik", role: "row" }, h("div", { role: "columnheader" }, h("input", { type: "checkbox", id: "hepsi", checked: !!hepsi, "aria-label": "Sayfadakilerin hepsini seç", onchange: function (e) { secIds.forEach(function (id) { var i = T.sec.indexOf(id); if (e.target.checked && i < 0) T.sec.push(id); if (!e.target.checked && i >= 0) T.sec.splice(i, 1); }); o.yenile(); } })),
    KOLON.slice(0, 2).map(function (k) { return kolonBas(k, o); }), h("div", { "class": "meta" }, KOLON.slice(2).map(function (k) { return kolonBas(k, o); })), h("div", { role: "columnheader" }));
  return h("div", { "class": "tablo", role: "table", "aria-label": "Mağazalar" }, bas, ms.map(function (m) { return satirEl(m, o); }));
}
function kolonBas(k, o) {
  if (!k[2] || !o.siralanir) return h("div", { role: "columnheader" }, k[0]);
  var a = S.sira === k[2][0] ? "ascending" : S.sira === k[2][1] ? "descending" : "none";
  return h("div", { role: "columnheader", "aria-sort": a }, h("button", { type: "button", onclick: function () { siralaTikla(k[2]); } }, k[0], a === "none" ? null : ikon(a === "ascending" ? "yukari" : "asagi", "x")));
}
function topluBar(o) {
  var ids = T.sec.filter(magaza), ad = h("input", { type: "text", id: "toplu-ad", placeholder: "Yeni liste adı", maxlength: "60", "aria-label": "Yeni liste adı" });
  if (!ids.length) return null;
  var ls = h("select", { id: "toplu-liste", "aria-label": "Listeye ekle", onchange: function (e) { if (e.target.value) topluListeye(e.target.value, ids); } }, h("option", { value: "" }, "Listeye ekle…"), S.listeler.map(function (l) { return h("option", { value: l.id }, l.ad); }));
  return h("div", { "class": "toplu", id: "toplu", role: "region", "aria-label": "Toplu işlemler" }, h("b", null, ids.length + " seçili"), ls,
    ad, h("button", { "class": "btn kucuk", type: "button", id: "toplu-yeni", onclick: function () { if (listeOlustur(ad.value, ids)) { T.sec = []; o.yenile(); yanCiz(); } } }, "Yeni listeye kaydet"),
    h("button", { "class": "btn kucuk", type: "button", id: "toplu-fav", onclick: function () { ids.forEach(function (id) { if (!favMi(id)) S.fav.push(id); }); kaydet(); bildir(ids.length + " mağaza favorilere eklendi"); yanCiz(); o.yenile(); } }, "Favorilere ekle"),
    h("button", { "class": "btn kucuk", type: "button", id: "toplu-csv", onclick: function () { csvIndir(MR.csvUret(ids.map(magaza), paket().csv)); } }, ikon("indir"), "CSV"),
    o.liste ? h("button", { "class": "btn kucuk", type: "button", id: "toplu-cikar", onclick: function () { var l = S.listeler.filter(function (x) { return x.id === o.liste; })[0]; if (l) { l.ids = l.ids.filter(function (x) { return ids.indexOf(x) < 0; }); kaydet(); } T.sec = []; yanCiz(); ciz(); } }, "Listeden çıkar") : null,
    h("button", { "class": "btn kucuk", type: "button", onclick: function () { T.sec = []; o.yenile(); } }, "Seçimi temizle"));
}
function topluListeye(lid, ids) {
  var l = S.listeler.filter(function (x) { return x.id === lid; })[0]; if (!l) return; var n = 0;
  ids.forEach(function (id) { if (l.ids.indexOf(id) < 0) { l.ids.push(id); n++; } }); kaydet(); bildir(n + " mağaza listeye eklendi: " + l.ad); yanCiz(); sonucCiz();
}
function listeOlustur(ad, ids) {
  ad = String(ad || "").trim();
  if (!ad) { bildir("Liste için bir ad yazın"); return false; }
  if (S.listeler.length >= paket().liste) { bildir("Paketinizde en çok " + paket().liste + " liste var. Ayarlar / Paket ekranından paketi değiştirin."); return false; }
  S.listeler.push({ id: uid("l"), ad: ad.slice(0, 60), ids: ids.slice() }); kaydet(); bildir("Liste kaydedildi: " + ad); yanCiz(); return true;
}

/* ---- çekmece (sağdan) ---- */
function cekAc(id) { T.cekmece = id; T.zil = false; T.kul = false; cekCiz(); ustCiz(); var k = CEK.all ? null : null; var b = doc.getElementById("cek-kapat"); if (b && b.focus) b.focus(); }
var cekKapaniyor = false;
function cekKapat() {
  var a = doc.getElementById("cekmece"), bitir = function () { cekKapaniyor = false; T.cekmece = ""; cekCiz(); };
  if (!a || cekKapaniyor) { if (!a) bitir(); return; }
  cekKapaniyor = true; a.classList.add("cik"); var o = a.previousSibling; if (o && o.classList) o.classList.add("cik");
  setTimeout(bitir, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 120 : 210);
}
function cekCiz() {
  var m = T.cekmece ? magaza(T.cekmece) : null;
  if (!T.cekmece) { koy(CEK); return; }
  if (!m) { koy(CEK, h("div", { "class": "ort", onclick: cekKapat }), h("aside", { "class": "cekmece", id: "cekmece", role: "dialog", "aria-modal": "true", "aria-label": "Mağaza ayrıntısı" }, h("div", { "class": "cek-ust" }, h("h2", { style: "flex:1" }, "Mağaza bulunamadı"), h("button", { "class": "ikon-btn", type: "button", id: "cek-kapat", "aria-label": "Kapat", onclick: cekKapat }, ikon("kapat"))))); return; }
  var ls = h("select", { id: "liste-sec", "aria-label": "Listeye ekle", onchange: function (e) { var l = S.listeler.filter(function (x) { return x.id === e.target.value; })[0]; if (l) { if (l.ids.indexOf(m.id) < 0) { l.ids.push(m.id); kaydet(); bildir("Listeye eklendi: " + l.ad); yanCiz(); } else bildir("Zaten bu listede"); } e.target.value = ""; } }, h("option", { value: "" }, S.listeler.length ? "Listeye ekle…" : "Önce liste oluşturun"), S.listeler.map(function (l) { return h("option", { value: l.id }, l.ad); }));
  ls.value = "";
  var neden = h("section", { "class": "kart" }, h("h2", null, m.durum === "ilk" ? "Tarih kanıtları" : "Neden yeni görünüyor"), h("ul", { "class": "zaman" }, m.neden.map(function (n) { return h("li", null, h("span", { "class": "t mono" }, MR.trTarih(n.tarih)), h("span", null, n.metin)); })), h("p", { "class": "muted", style: "margin-top:6px;font-size:13.5px" }, "Tarihler ipucudur, kesin bilgi değildir. Sorarak netleştirin."));
  var araclar = h("section", { "class": "kart" }, h("h2", null, "Ana sayfa kodunda görünenler"), m.araclar ? [
    h("p", { "class": "muted", style: "font-size:13.5px" }, "Sitede izi görülen araçlar"), h("div", { "class": "yatay", style: "margin:4px 0 10px" }, m.araclar.gorulen.length ? m.araclar.gorulen.map(function (a) { return h("span", { "class": "chip" }, a); }) : h("span", { "class": "muted" }, "Hiçbiri görünmüyor")),
    h("p", { "class": "muted", style: "font-size:13.5px" }, "Ana sayfa kodunda görünmeyenler"), h("div", { "class": "yatay", style: "margin:4px 0" }, m.araclar.gorunmeyen.length ? m.araclar.gorunmeyen.map(function (a) { return h("span", { "class": "chip olasi" }, a); }) : h("span", { "class": "muted" }, "Hepsinin izi görünüyor")),
    h("p", { "class": "muted", style: "font-size:13.5px" }, "Başka sayfalarda ya da başka yolla kullanılıyor olabilir.")] : [h("p", null, "—"), h("p", { "class": "muted", style: "font-size:13.5px" }, "Bu altyapıda araç bilgisi gösterilmiyor.")]);
  var kimlik = h("section", { "class": "kart" }, h("h2", null, "Kimlik"), h("dl", { "class": "ozet" }, h("dt", null, "Alan adı"), h("dd", { "class": "mono" }, m.alan), h("dt", null, "Altyapı"), h("dd", null, m.platform), h("dt", null, "Kategori"), h("dd", null, m.kategori), h("dt", null, "Şehir"), h("dd", null, m.sehir), h("dt", null, "İletişim"), h("dd", null, MR.GRUPLAR[m.grup]), h("dt", null, "Radarda ilk görülme"), h("dd", { "class": "mono" }, MR.trTarih(m.ilk_gorulme)), m.urun_sayisi != null ? [h("dt", null, "Ürün sayısı"), h("dd", { "class": "mono" }, String(m.urun_sayisi))] : null));
  koy(CEK, h("div", { "class": "ort", onclick: cekKapat }),
    h("aside", { "class": "cekmece", id: "cekmece", role: "dialog", "aria-modal": "true", "aria-label": m.ad + " ayrıntısı" },
      h("div", { "class": "cek-ust" }, h("div", { style: "flex:1;min-width:0" }, h("h2", { style: "font-size:19px" }, m.ad), h("div", { "class": "muted mono", style: "font-size:13.5px" }, m.alan), h("div", { "class": "yatay", style: "margin-top:8px" }, durumChip(m), grupChip(m), ornekChip())), h("button", { "class": "ikon-btn", type: "button", id: "cek-kapat", "aria-label": "Ayrıntıyı kapat", onclick: cekKapat }, ikon("kapat"))),
      h("div", { "class": "cek-ic" }, h("div", { "class": "yatay" }, favDugme(m.id), ls), kimlik, neden, araclar, teknolojiKart(m), h("section", { "class": "kart", id: "iletisim" }, h("h2", null, "İletişim"), iletisimGovde(m)))));
}
function teknolojiKart(m) {
  if (!m.teknoloji) return null;
  return h("section", { "class": "kart" }, kartBas("Ödeme, kargo ve pazarlama izleri"), Object.keys(MR.TEK).map(function (k) { return h("div", { style: "margin-top:6px" }, h("p", { "class": "muted", style: "font-size:13.5px" }, MR.TEK_AD[k]), h("div", { "class": "yatay", style: "margin-top:3px" }, m.teknoloji[k].length ? m.teknoloji[k].map(function (a) { return h("span", { "class": "chip" }, a); }) : h("span", { "class": "muted" }, "İzi görünmüyor"))); }));
}
function iletisimGovde(m) {
  if (m.grup === "acik") return m.kanallar.map(function (k) { return h("div", { "class": "kanal" }, h("b", null, MR.KANALLAR[k.tur]), h("span", { "class": "mono" }, k.deger), h("a", { href: k.kaynak_url, target: "_blank", rel: "noopener noreferrer" }, "Bilginin bulunduğu sayfa")); });
  return [h("p", { "class": "kvkk muted", style: "font-size:13.5px;margin-bottom:4px" }, MR.KVKK), m.kanallar.map(function (k) { return h("div", { "class": "kanal" }, h("b", null, MR.KANALLAR[k.tur]), h("span", { "class": "muted" }, "Değer gösterilmez"), h("a", { href: k.kaynak_url, target: "_blank", rel: "noopener noreferrer" }, "Bilginin bulunduğu sayfa")); })];
}

/* ---- komut paleti ---- */
function paletAc() { T.palet = true; T.paletQ = ""; T.paletI = 0; T.zil = false; T.kul = false; ustCiz(); paletCiz(); var i = doc.getElementById("palet-giris"); if (i && i.focus) i.focus(); }
function paletKapat() { T.palet = false; koy(PAL); }
function paletOgeler() {
  var q = MR.kat(T.paletQ.trim()), out = [];
  function eslesir(t) { return !q || MR.kat(t).indexOf(q) >= 0; }
  menuDuz().forEach(function (o) { if (eslesir(o.ad)) out.push({ gr: "Sayfalar", ad: o.ad, ik: o.ik, yap: function () { git(o.r); } }); });
  [["Temayı değiştir (şu an: " + TEMA_AD[S.tema] + ")", "ay", temaDegis], [S.dar ? "Menüyü genişlet" : "Menüyü daralt", "sol", darDegis], ["Yeni alarm kuralı oluştur", "zil", function () { T.taslakKural = null; git("alarmlar"); }], ["CSV dışa aktar", "indir", function () { git("disa-aktar"); }], ["API anahtarı oluştur", "mcp", function () { git("ayarlar/anahtarlar"); }]].forEach(function (a) { if (eslesir(a[0])) out.push({ gr: "İşlemler", ad: a[0], ik: a[1], yap: a[2] }); });
  var ms = q ? MR.suz(T.veri, Object.assign({}, MR.BOS_SUZGEC, { q: T.paletQ.trim() })).slice(0, 6) : MR.sirala(T.veri, "yeni").slice(0, 4);
  ms.forEach(function (m) { out.push({ gr: q ? "Mağazalar" : "Son tespitler", ad: m.ad, alt: m.alan, ik: "tablo", yap: function () { cekAc(m.id); } }); });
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
  var giris = h("input", { id: "palet-giris", type: "text", placeholder: "Sayfa, işlem veya mağaza ara…", "aria-label": "Komut paleti", autocomplete: "off", value: T.paletQ,
    oninput: function (e) { T.paletQ = e.target.value; T.paletI = 0; paletListe(); },
    onkeydown: function (e) { if (e.key === "ArrowDown") { e.preventDefault(); T.paletI = Math.min(PALOGE.length - 1, T.paletI + 1); paletListe(); } else if (e.key === "ArrowUp") { e.preventDefault(); T.paletI = Math.max(0, T.paletI - 1); paletListe(); } else if (e.key === "Enter") { e.preventDefault(); paletCalistir(T.paletI); } } });
  koy(PAL, h("div", { "class": "palet-kap", onclick: function (e) { if (e.target.className === "palet-kap") paletKapat(); } }, h("div", { "class": "palet", role: "dialog", "aria-modal": "true", "aria-label": "Komut paleti" }, giris, PALLISTE)));
  paletListe();
}

/* ================= EKRANLAR ================= */
function veriBekle() { if (T.yuk === "hata") return hataKutu(); if (T.yuk !== "hazir") return iskeletler(5); return null; }
function filtreliSonuc() { return MR.sirala(MR.suz(T.veri, S.f), S.sira); }

/* Genel Bakış */
function ekranGenel() {
  var b = veriBekle(); if (b) return [baslik("Genel Bakış"), b];
  var K = MR.kpi(T.veri, S.kurallar), D = MR.donemOzet(T.veri, 30), son = MR.sirala(T.veri, "yeni").slice(0, 7), esl = MR.bildirimler(T.veri, S.kurallar, 14);
  var plat = MR.dagilim(T.veri, "platform"), kat = MR.dagilim(T.veri, "kategori", 6), seh = MR.dagilim(T.veri, "sehir", 6);
  return [baslik("Genel Bakış", "Radarın son durumu. Sayılar kurgusal örnek veriden hesaplanır; gerçek ölçüm değildir.", ornekChip()),
    h("div", { "class": "kpi-izgara" }, kpiKart("Bugün yeni mağaza", K.bugun.n, K.bugun.d, "%", K.bugun.s), kpiKart("Bu hafta (7 gün)", K.hafta.n, K.hafta.d, "%", K.hafta.s), kpiKart("Şirket oranı (7 gün)", K.sirket.n == null ? null : "%" + K.sirket.n, K.sirket.d, " puan", K.sirket.s), kpiKart("Aktif alarm", K.alarm.n, null, "", K.alarm.s, K.alarm.esles + " eşleşme (14 gün)")),
    h("div", { "class": "izgara2" }, h("section", { "class": "kart" }, kartBas("Son 30 günde yeni mağaza"), barGrafik(D.seri, etiketler(30), "Son 30 gün"), h("p", { "class": "muted", style: "font-size:13px" }, "Toplam " + D.toplam + " mağaza, günlük ortalama " + String(D.gunluk).replace(".", ","))),
      h("section", { "class": "kart" }, kartBas("Altyapı dağılımı"), hbListe(plat.ogeler, plat.toplam))),
    h("div", { "class": "izgara2e" }, h("section", { "class": "kart" }, kartBas("Kategori dağılımı"), hbListe(kat.ogeler, kat.toplam)), h("section", { "class": "kart" }, kartBas("Şehir dağılımı"), hbListe(seh.ogeler, seh.toplam))),
    h("div", { "class": "izgara2e" }, h("section", { "class": "kart" }, kartBas("Son tespitler"), h("ul", { "class": "akis" }, son.map(akisOge))),
      h("section", { "class": "kart" }, kartBas("Alarm eşleşmeleri"), esl.length ? h("ul", { "class": "akis" }, esl.slice(0, 6).map(function (x) { return akisOge(x.magaza, MR.kuralAdi(x.kural)); })) : h("p", { "class": "muted" }, "Eşleşme yok. Alarmlar sekmesinden kural ekleyin."), h("a", { href: "#/alarmlar", style: "display:inline-block;margin-top:8px" }, "Alarm kuralları")))];
}
function akisOge(m, not) {
  return h("li", { onclick: function () { cekAc(m.id); } }, h("span", { "class": "nokta" }), h("div", { style: "min-width:0" }, h("b", null, m.ad), h("div", { "class": "muted", style: "font-size:13px" }, (not ? not + " · " : "") + m.platform + " · " + m.kategori + " · " + m.sehir)), h("span", { "class": "muted mono" }, MR.trTarih(m.ilk_gorulme)));
}

/* Yeni Mağazalar: akış */
function ekranYeni() {
  var b = veriBekle(); if (b) return [baslik("Yeni Mağazalar"), b];
  var ms = MR.sirala(MR.pencere(T.veri, 0, 13), "yeni").filter(function (m) { return !T.yeniDurum || m.durum === T.yeniDurum; }), gruplar = {}, gunler = [];
  ms.forEach(function (m) { if (!gruplar[m.ilk_gorulme]) { gruplar[m.ilk_gorulme] = []; gunler.push(m.ilk_gorulme); } gruplar[m.ilk_gorulme].push(m); });
  var cipler = [["", "Tümü"], ["yeni", "Yeni"], ["olasi", "Olası yeni"], ["ilk", "İlk görülme"]].map(function (c) { return h("button", { "class": "chip", type: "button", "aria-pressed": String(T.yeniDurum === c[0]), onclick: function () { T.yeniDurum = c[0]; ciz(); } }, c[1]); });
  return [baslik("Yeni Mağazalar", "Son 14 günde radara giren mağazalar, en yeniden eskiye.", h("span", { "class": "canli" }, h("i"), "Örnek akış")),
    h("div", { "class": "yatay" }, cipler, h("span", { "class": "muted", id: "yeni-say" }, ms.length + " mağaza")),
    ms.length ? h("section", { "class": "kart", id: "akis" }, gunler.map(function (d) { return [h("div", { "class": "gun-baslik" }, MR.trTarih(d) + (d === MR.BUGUN ? " · bugün" : "")), h("ul", { "class": "akis" }, gruplar[d].map(function (m) { return h("li", { onclick: function () { cekAc(m.id); } }, h("span", { "class": "nokta" }), h("div", { style: "min-width:0" }, h("b", null, m.ad), h("div", { "class": "muted", style: "font-size:13px" }, m.platform + " · " + m.kategori + " · " + m.sehir)), h("span", { "class": "yatay" }, durumChip(m), grupChip(m))); }))]; })) : bosKutu("Bu süzgece uyan yeni mağaza yok", "Başka bir durum seçin.")];
}

/* Mağazalar */
function aktifSuzgec() { var n = 0; Object.keys(S.f).forEach(function (k) { if (S.f[k] && k !== "q") n++; }); return n; }
function suzgecDegis(k, v) { S.f[k] = v; T.sayfa = 1; kaydet(); sonucCiz(); }
var SUZ_AD = { platform: "Altyapı", kategori: "Kategori", sehir: "Şehir", grup: "İletişim", kanal: "Kanal", durum: "Durum", bas: "En erken", bit: "En geç" };
function suzDeger(k, v) { return k === "grup" ? MR.GRUPLAR[v] : k === "kanal" ? MR.KANALLAR[v] : k === "durum" ? MR.DURUMLAR[v] : k === "bas" || k === "bit" ? MR.trTarih(v) : v; }
function ekranMagazalar() {
  var b = veriBekle(); if (b) return [baslik("Mağazalar"), b];
  var f = S.f;
  var panel = T.suzAcik ? h("div", { "class": "suz-panel", id: "suz-panel" },
    secici("f-platform", "Altyapı", MR.PLATFORMLAR, f.platform, function (v) { suzgecDegis("platform", v); }, "Hepsi"), secici("f-kategori", "Kategori", MR.KATEGORILER, f.kategori, function (v) { suzgecDegis("kategori", v); }, "Hepsi"),
    secici("f-sehir", "Şehir", MR.SEHIRLER, f.sehir, function (v) { suzgecDegis("sehir", v); }, "Hepsi"), secici("f-grup", "İletişim", [["acik", "İletişim gösterilir"], ["kisili", "Kişi ifadeli, gösterilmez"]], f.grup, function (v) { suzgecDegis("grup", v); }, "Hepsi"),
    secici("f-kanal", "İletişim kanalı türü", Object.keys(MR.KANALLAR).map(function (k) { return [k, MR.KANALLAR[k]]; }), f.kanal, function (v) { suzgecDegis("kanal", v); }, "Hepsi"), secici("f-durum", "Durum", [["yeni", "Yeni"], ["olasi", "Olası yeni"], ["ilk", "İlk görülme"]], f.durum, function (v) { suzgecDegis("durum", v); }, "Hepsi"),
    h("label", { "class": "alan", "for": "f-bas" }, "İlk görülme: en erken", h("input", { id: "f-bas", type: "date", value: f.bas, min: "2026-10-01", max: MR.BUGUN, onchange: function (e) { suzgecDegis("bas", e.target.value); } })),
    h("label", { "class": "alan", "for": "f-bit" }, "İlk görülme: en geç", h("input", { id: "f-bit", type: "date", value: f.bit, min: "2026-10-01", max: MR.BUGUN, onchange: function (e) { suzgecDegis("bit", e.target.value); } }))) : null;
  return [baslik("Mağazalar", "Karta ya da satıra tıklayınca ayrıntı sağdan açılır. Tablo görünümünde birden çok satır seçip listeye ekleyebilir ya da CSV alabilirsiniz.", ornekChip()), kvkkBant(),
    h("div", { "class": "arac-cubugu" }, h("div", { "class": "arama" },
      h("label", { "class": "alan", "for": "ara" }, "Mağaza ara", h("input", { id: "ara", type: "search", value: f.q, placeholder: "Ad, alan adı, kategori veya şehir", oninput: function (e) { suzgecDegis("q", e.target.value); } })),
      h("div", { "class": "sirala" }, secici("sirala", "Sırala", [["yeni", "İlk görülme: yeniden eskiye"], ["eski", "İlk görülme: eskiden yeniye"], ["ad", "Alan adı A-Z"], ["ad-", "Alan adı Z-A"], ["kategori", "Kategori"], ["platform", "Altyapı"], ["sehir", "Şehir"], ["grup", "İletişim"]], S.sira, function (v) { S.sira = v; T.sayfa = 1; kaydet(); sonucCiz(); })),
      h("button", { "class": "btn", type: "button", id: "suz-ac", "aria-expanded": String(T.suzAcik), onclick: function () { T.suzAcik = !T.suzAcik; ciz(); } }, ikon("suz"), "Filtreler" + (aktifSuzgec() ? " (" + aktifSuzgec() + ")" : ""))), panel,
      h("div", { id: "sonuc" }))];
}
function gorunumSeg() {
  function d(ad, k) { return h("button", { type: "button", "aria-pressed": String((T.gor || "kart") === k), onclick: function () { T.gor = k; sonucCiz(); } }, ad); }
  return h("span", { "class": "gor-seg", role: "group", "aria-label": "Görünüm" }, d("Kart", "kart"), d("Tablo", "tablo"));
}
function sonucCiz() {
  var kap = doc.getElementById("sonuc"); if (!kap) return;
  var tum = filtreliSonuc(), p = MR.sayfala(tum, T.sayfa, S.boyut); T.sayfa = p.sayfa;
  var o = { siralanir: true, yenile: sonucCiz };
  function hizli(k, v, ad) { return h("button", { "class": "chip", type: "button", "aria-pressed": String(S.f[k] === v), onclick: function () { suzgecDegis(k, S.f[k] === v ? "" : v); } }, ad); }
  var cipler = Object.keys(SUZ_AD).filter(function (k) { return S.f[k]; }).map(function (k) { return h("span", { "class": "chip olasi", "data-suz": k }, SUZ_AD[k] + ": " + suzDeger(k, S.f[k]), h("button", { type: "button", "aria-label": SUZ_AD[k] + " süzgecini kaldır", style: "border:0;background:none;padding:0;color:inherit;display:inline-grid", onclick: function () { suzgecDegis(k, ""); } }, ikon("kapat", "x"))); });
  var govde;
  if (!tum.length) govde = bosKutu("Bu süzgeçlere uyan mağaza yok", "Süzgeçleri gevşetin ya da temizleyin.", h("button", { "class": "btn ana", type: "button", onclick: function () { S.f = Object.assign({}, MR.BOS_SUZGEC); T.sayfa = 1; kaydet(); ciz(); } }, "Süzgeçleri temizle"));
  else govde = h("div", null, T.gor === "tablo" ? tablo(p.ogeler, o) : kartlar(p.ogeler), sayfalama(p));
  koy(kap, h("div", { "class": "yatay", style: "margin:4px 0 10px" }, h("b", { id: "sonuc-baslik", "aria-live": "polite" }, "Sonuç: " + p.toplam + " mağaza"), gorunumSeg(), hizli("durum", "yeni", "Yeni"), hizli("durum", "olasi", "Olası yeni"), hizli("grup", "acik", "İletişim gösterilir"), hizli("grup", "kisili", "Kişi ifadeli, gösterilmez"), cipler,
    (aktifSuzgec() || S.f.q) ? h("button", { "class": "btn kucuk", type: "button", id: "temizle", onclick: function () { S.f = Object.assign({}, MR.BOS_SUZGEC); T.sayfa = 1; kaydet(); ciz(); } }, "Süzgeçleri temizle") : null,
    h("button", { "class": "btn kucuk", type: "button", id: "kural-kur", onclick: function () { T.taslakKural = { platform: S.f.platform, kategori: S.f.kategori, sehir: S.f.sehir, grup: S.f.grup, kanal: S.f.kanal }; git("alarmlar"); } }, ikon("zil"), "Bu süzgeçle alarm kur")), topluBar(o), govde);
}
function sayfalama(p) {
  function gidis(n) { return function () { T.sayfa = n; sonucCiz(); }; }
  var d = [], a = Math.max(1, p.sayfa - 2), z = Math.min(p.toplamSayfa, a + 4); a = Math.max(1, z - 4);
  function dg(n) { return h("button", { "class": "btn kucuk", type: "button", "aria-current": n === p.sayfa ? "page" : null, "aria-label": "Sayfa " + n, onclick: gidis(n) }, String(n)); }
  if (a > 1) { d.push(dg(1)); if (a > 2) d.push(h("span", { "class": "muted" }, "…")); }
  for (var i = a; i <= z; i++) if (!(i === 1 && a > 1)) d.push(dg(i));
  if (z < p.toplamSayfa) { if (z < p.toplamSayfa - 1) d.push(h("span", { "class": "muted" }, "…")); d.push(dg(p.toplamSayfa)); }
  return h("nav", { "class": "sayfalama", "aria-label": "Sayfalar" }, h("button", { "class": "btn kucuk", type: "button", id: "onceki", disabled: p.sayfa <= 1 ? true : null, onclick: gidis(p.sayfa - 1) }, "Önceki"), d, h("button", { "class": "btn kucuk", type: "button", id: "sonraki", disabled: p.sayfa >= p.toplamSayfa ? true : null, onclick: gidis(p.sayfa + 1) }, "Sonraki"), h("span", { "class": "muted mono" }, p.ilk + "–" + p.son + " / " + p.toplam),
    h("span", { style: "margin-left:auto;min-width:130px" }, secici("boyut", "Sayfa başına", [["10", "10"], ["25", "25"], ["50", "50"]], String(S.boyut), function (v) { S.boyut = parseInt(v, 10); T.sayfa = 1; kaydet(); sonucCiz(); })));
}

/* Pazar Analizi */
function ekranPazar() {
  var b = veriBekle(); if (b) return [baslik("Pazar Analizi"), b];
  var D = MR.donemOzet(T.veri, T.donem), toplamTur = D.acik + D.kisili;
  var seg = h("div", { "class": "segment", role: "group", "aria-label": "Dönem" }, [7, 30, 60].map(function (n) { return h("button", { type: "button", "aria-pressed": String(T.donem === n), onclick: function () { T.donem = n; ciz(); } }, "Son " + n + " gün"); }));
  return [baslik("Pazar Analizi", "Seçtiğiniz dönemde radara giren mağazaların seyri. Örnek veriden hesaplanır.", seg),
    h("div", { "class": "kpi-izgara" }, kpiKart("Yeni mağaza", D.toplam, D.degisim, "%", D.seri, D.onceki == null ? "önceki dönem verisi yok" : null), kpiKart("Günlük ortalama", String(D.gunluk).replace(".", ","), null, "", D.seri, "dönem ortalaması"),
      kpiKart("İletişim gösterilen oranı", toplamTur ? "%" + Math.round(D.acik / toplamTur * 100) : null, null, "", MR.seri(T.veri, Math.min(14, T.donem), MR.kur), "dönem payı"), kpiKart("Önceki dönem", D.onceki == null ? null : D.onceki, null, "", D.seri, D.onceki == null ? "veri 60 günle sınırlı" : "yeni mağaza")),
    h("section", { "class": "kart" }, kartBas("Günlük yeni mağaza trendi"), barGrafik(D.seri, etiketler(T.donem), "Son " + T.donem + " gün")),
    h("div", { "class": "izgara2e" }, h("section", { "class": "kart" }, kartBas("Altyapıya göre"), hbListe(D.platform.ogeler, D.platform.toplam)), h("section", { "class": "kart" }, kartBas("İletişim durumuna göre"), yigilBar([["İletişim gösterilir", D.acik], ["Kişi ifadeli, gösterilmez", D.kisili]], toplamTur))),
    h("div", { "class": "izgara2e" }, h("section", { "class": "kart" }, kartBas("En çok yeni mağaza gelen kategoriler"), hbListe(D.kategori.ogeler, D.kategori.toplam)), h("section", { "class": "kart" }, kartBas("En çok yeni mağaza gelen şehirler"), hbListe(D.sehir.ogeler, D.sehir.toplam)))];
}

/* Teknoloji Takibi */
function ekranTeknoloji() {
  var b = veriBekle(); if (b) return [baslik("Teknoloji Takibi"), b];
  var R = MR.teknolojiOran(T.veri, T.tekPlat);
  return [baslik("Teknoloji Takibi", "Mağazaların ana sayfa kodunda izi görülen ödeme, kargo ve pazarlama araçlarının oranı.", ornekChip()),
    h("div", { "class": "bant bilgi" }, "Oranlar kurgusal örnek mağazalardan hesaplanır, gerçek bir ölçüm değildir. Shopify mağazaları araç oranlarına girmez."),
    h("div", { "class": "yatay" }, h("div", { style: "min-width:200px" }, secici("tek-platform", "Altyapı", MR.PLATFORMLAR.filter(function (p) { return p !== "Shopify"; }), T.tekPlat, function (v) { T.tekPlat = v; ciz(); }, "Tüm altyapılar")), h("span", { "class": "muted", id: "tek-taban" }, "Taban: " + R.taban + " mağaza")),
    R.taban ? h("div", { "class": "izgara3" }, Object.keys(R.gruplar).map(function (k) { return h("section", { "class": "kart", "data-grup": k }, kartBas(MR.TEK_AD[k]), hbListe(R.gruplar[k], R.taban, "oran")); })) : bosKutu("Bu altyapıda mağaza yok", "Başka bir altyapı seçin.")];
}

/* Listeler */
function ekranListeler(acik) {
  var b = veriBekle(); if (b) return [baslik("Listeler"), b];
  function kartL(id, ad, n, sil) { return h("div", { "class": "liste-satir" }, h("div", null, h("h3", null, ad), h("span", { "class": "muted" }, n + " mağaza")), h("div", { "class": "yatay" }, h("a", { "class": "btn kucuk", href: "#/listeler/" + id }, "Aç"), sil ? h("button", { "class": "btn kucuk tehlike", type: "button", "aria-label": ad + " listesini sil", onclick: function () { S.listeler = S.listeler.filter(function (l) { return l.id !== id; }); kaydet(); bildir("Liste silindi"); yanCiz(); ciz(); } }, ikon("sil"), "Sil") : null)); }
  if (acik) {
    var l = acik === "fav" ? { ad: "Favoriler", ids: S.fav } : S.listeler.filter(function (x) { return x.id === acik; })[0];
    if (!l) return [baslik("Liste bulunamadı"), bosKutu("Bu liste yok", "Silinmiş olabilir.", h("a", { "class": "btn ana", href: "#/listeler" }, "Listelere dön"))];
    var ms = l.ids.map(magaza).filter(Boolean), o = { siralanir: false, yenile: ciz, liste: acik === "fav" ? null : acik };
    return [baslik(l.ad, ms.length + " mağaza", h("div", { "class": "yatay" }, h("a", { "class": "btn kucuk", href: "#/listeler" }, ikon("geri"), "Listeler"), acik !== "fav" ? h("button", { "class": "btn kucuk", type: "button", id: "liste-csv", onclick: function () { T.disaKap = acik; git("disa-aktar"); } }, ikon("indir"), "CSV") : null)), topluBar(o),
      ms.length ? tablo(ms, o) : bosKutu(acik === "fav" ? "Henüz favori yok" : "Bu liste boş", acik === "fav" ? "Satırdaki yıldıza basarak favori ekleyin." : "Mağazalar sekmesinde satırları seçip listeye ekleyin.", h("a", { "class": "btn ana", href: "#/magazalar" }, "Mağazalara git"))];
  }
  return [baslik("Listeler", "Kendi listeleriniz ve favorileriniz. Kayıtlar bu tarayıcıda saklanır.", ornekChip()),
    h("section", { "class": "kart" }, kartBas("Kayıtlı listeler", h("span", { "class": "muted mono" }, S.listeler.length + " / " + paket().liste)), kartL("fav", "Favoriler", S.fav.filter(magaza).length, false), S.listeler.map(function (l) { return kartL(l.id, l.ad, l.ids.filter(magaza).length, true); }),
      S.listeler.length ? null : h("p", { "class": "muted", style: "margin-top:8px" }, "Kayıtlı liste yok. Mağazalar sekmesinde satırları seçip “Yeni listeye kaydet” ile oluşturun."))];
}

/* Alarmlar */
function ekranAlarmlar() {
  var b = veriBekle(); if (b) return [baslik("Alarmlar"), b];
  var gelen = MR.bildirimler(T.veri, S.kurallar, 14), k = T.taslakKural || { platform: "", kategori: "", sehir: "", grup: "", kanal: "" }, okunmamis = gelen.filter(function (x) { return S.okundu.indexOf(x.id) < 0; });
  var adA = h("input", { id: "k-ad", type: "text", placeholder: "Boş bırakırsanız süzgeçlerden üretilir", maxlength: "60" });
  var form = h("section", { "class": "kart", id: "kural-form" }, kartBas("Kural oluşturucu", h("span", { "class": "muted mono" }, S.kurallar.length + " / " + paket().kural)), h("p", { "class": "muted", style: "margin-bottom:10px" }, "Kurala uyan ve son 14 günde ilk kez görülen mağazalar eşleşme olarak listelenir. Bu taslakta e-posta ya da mesaj gönderilmez."),
    h("div", { "class": "formgrid" }, secici("k-platform", "Altyapı", MR.PLATFORMLAR, k.platform, function (v) { k.platform = v; }, "Hepsi"), secici("k-kategori", "Kategori", MR.KATEGORILER, k.kategori, function (v) { k.kategori = v; }, "Hepsi"), secici("k-sehir", "Şehir", MR.SEHIRLER, k.sehir, function (v) { k.sehir = v; }, "Hepsi"),
      secici("k-grup", "İletişim", [["acik", "İletişim gösterilir"], ["kisili", "Kişi ifadeli, gösterilmez"]], k.grup, function (v) { k.grup = v; }, "Hepsi"), secici("k-kanal", "Kanal türü", Object.keys(MR.KANALLAR).map(function (x) { return [x, MR.KANALLAR[x]]; }), k.kanal, function (v) { k.kanal = v; }, "Hepsi"), h("label", { "class": "alan", "for": "k-ad" }, "Kural adı", adA)),
    h("div", { "class": "yatay", style: "margin-top:12px" }, h("button", { "class": "btn ana", type: "button", id: "kural-kaydet", onclick: function () {
      if (S.kurallar.length >= paket().kural) { bildir("Paketinizde en çok " + paket().kural + " alarm kuralı var. Ayarlar / Paket ekranından paketi değiştirin."); return; }
      S.kurallar.push({ id: uid("k"), ad: adA.value.trim().slice(0, 60), platform: k.platform, kategori: k.kategori, sehir: k.sehir, grup: k.grup, kanal: k.kanal, aktif: true }); T.taslakKural = null; kaydet(); bildir("Alarm kuralı eklendi"); yanCiz(); ustCiz(); ciz(); } }, ikon("arti"), "Kuralı ekle")));
  var kurallar = h("section", { "class": "kart" }, kartBas("Kurallarım", h("span", { "class": "muted" }, S.kurallar.length + " kural")), S.kurallar.length ? S.kurallar.map(function (r) {
    var n = gelen.filter(function (x) { return x.kural.id === r.id; }).length;
    return h("div", { "class": "kural" }, h("div", null, h("b", null, MR.kuralAdi(r)), h("div", { "class": "muted", style: "font-size:13.5px" }, r.aktif ? n + " eşleşme" : "Kapalı")), h("div", { "class": "yatay" }, h("button", { "class": "btn kucuk", type: "button", "aria-pressed": String(r.aktif), onclick: function () { r.aktif = !r.aktif; kaydet(); yanCiz(); ustCiz(); ciz(); } }, r.aktif ? "Kapat" : "Aç"), h("button", { "class": "btn kucuk tehlike", type: "button", "aria-label": MR.kuralAdi(r) + " kuralını sil", onclick: function () { S.kurallar = S.kurallar.filter(function (x) { return x.id !== r.id; }); kaydet(); yanCiz(); ustCiz(); ciz(); } }, ikon("sil"))));
  }) : h("p", { "class": "muted" }, "Henüz kural yok. Soldaki formla ilk kuralınızı ekleyin."));
  var esles = h("section", { "class": "kart" }, kartBas("Eşleşmeler", h("button", { "class": "btn kucuk", type: "button", id: "tumu-oku", disabled: okunmamis.length ? null : true, onclick: function () { okunmamis.forEach(function (x) { S.okundu.push(x.id); }); kaydet(); yanCiz(); ustCiz(); ciz(); } }, ikon("tik"), "Tümünü okundu say")),
    gelen.length ? h("ul", { "class": "akis" }, gelen.slice(0, 40).map(function (x) { var o = S.okundu.indexOf(x.id) >= 0; return h("li", { "class": "bil", onclick: function () { okuIsaretle(x.id); yanCiz(); ustCiz(); cekAc(x.magaza.id); } }, h("span", { "class": "nokta" + (o ? " sessiz" : "") }), h("div", { style: "min-width:0" }, h("b", null, x.magaza.ad), h("div", { "class": "muted", style: "font-size:13px" }, MR.kuralAdi(x.kural) + " · " + x.magaza.platform + " · " + x.magaza.sehir), h("span", { "class": "sr-only" }, o ? "Okundu" : "Okunmadı")), h("span", { "class": "muted mono" }, MR.trTarih(x.tarih))); })) : h("p", { "class": "muted" }, S.kurallar.some(function (r) { return r.aktif; }) ? "Açık kurallarınıza uyan, son 14 günde görülen mağaza yok." : "Eşleşme görmek için en az bir açık alarm kuralı ekleyin."));
  return [baslik("Alarmlar", "Kural kurun, eşleşen yeni mağazaları izleyin.", ornekChip()), h("div", { "class": "izgara2e" }, h("div", { "class": "yigin" }, form, kurallar), esles)];
}

/* Dışa Aktar */
function disaKapsam() {
  var k = T.disaKap;
  if (k === "secim" && T.sec.length) return { ad: "Seçili mağazalar", ms: T.sec.map(magaza).filter(Boolean) };
  if (k === "fav") return { ad: "Favoriler", ms: S.fav.map(magaza).filter(Boolean) };
  var l = S.listeler.filter(function (x) { return x.id === k; })[0];
  if (l) return { ad: l.ad, ms: l.ids.map(magaza).filter(Boolean) };
  return { ad: "Mevcut süzgeç sonucu", ms: filtreliSonuc() };
}
function ekranDisaAktar() {
  var b = veriBekle(); if (b) return [baslik("Dışa Aktar"), b];
  var kap = disaKapsam(), c = MR.csvUret(kap.ms, paket().csv), onizle = c.satirlar.slice(0, 5);
  var sec = [["suzgec", "Mevcut süzgeç sonucu"], ["fav", "Favoriler"]].concat(T.sec.length ? [["secim", "Seçili mağazalar (" + T.sec.length + ")"]] : []).concat(S.listeler.map(function (l) { return [l.id, "Liste: " + l.ad]; }));
  var deger = kap.ad === "Mevcut süzgeç sonucu" ? "suzgec" : kap.ad === "Seçili mağazalar" ? "secim" : T.disaKap;
  return [baslik("Dışa Aktar", "CSV dosyasına mağazaların herkese açık iletişim kanalları ve bilginin bulunduğu sayfa bağlantısı girer; yanında kişi adı ya da unvanı yazılı olanlar girmez.", ornekChip()), kvkkBant(),
    h("section", { "class": "kart yigin" }, secici("kapsam", "Neyi dışa aktaralım?", sec, deger, function (v) { T.disaKap = v; ciz(); }),
      h("dl", { "class": "ozet", id: "csv-ozet" }, h("dt", null, "Seçilen mağaza"), h("dd", { "class": "mono" }, String(kap.ms.length)), h("dt", null, "Dosyaya giren mağaza"), h("dd", { "class": "mono" }, String(c.acik)), h("dt", null, "Dosyadaki satır"), h("dd", { "class": "mono" }, String(c.satirlar.length)), h("dt", null, "Dışarıda kalan"), h("dd", null, "Yanında kişi ifadesi olan " + c.haric.kisili)),
      c.kesildi ? h("div", { "class": "bant" }, "Paketinizin sınırı " + paket().csv.toLocaleString("tr-TR") + " satır; " + c.toplam + " satırdan ilk " + c.satirlar.length + " tanesi aktarılır.") : null,
      c.satirlar.length ? h("div", { "class": "tablo-kap" }, h("table", { "class": "onizle" }, h("thead", null, h("tr", null, ["Alan adı", "Kanal", "Değer", "Kaynak sayfa"].map(function (x) { return h("th", { scope: "col" }, x); }))), h("tbody", null, onizle.map(function (s) { return h("tr", null, h("td", null, s[0]), h("td", null, s[2]), h("td", null, s[3]), h("td", null, s[4])); })))) : bosKutu("Aktarılacak kanal yok", "Seçimde iletişim kanalı bulunan mağaza yok ya da liste boş."),
      h("div", { "class": "yatay" }, h("button", { "class": "btn ana", type: "button", id: "csv-indir", disabled: c.satirlar.length ? null : true, onclick: function () { csvIndir(c); } }, ikon("indir"), "CSV indir"), h("span", { "class": "muted" }, "UTF-8, virgülle ayrılmış")))];
}
function csvIndir(c) {
  var ad = "magaza-radari-ornek-" + MR.BUGUN + ".csv";
  function yedek() {
    try { var b = new g.Blob([c.metin], { type: "text/csv;charset=utf-8" }), u = g.URL.createObjectURL(b), a = doc.createElement("a"); a.href = u; a.download = ad; doc.body.appendChild(a); a.click(); doc.body.removeChild(a); g.setTimeout(function () { try { g.URL.revokeObjectURL(u); } catch (e) {} }, 1000); bildir("CSV hazırlandı (" + c.satirlar.length + " satır)"); }
    catch (e) { bildir("CSV indirilemedi; tarayıcı dosya indirmeye izin vermiyor olabilir"); }
  }
  var cl = g.claude, p = null;
  try { if (cl && typeof cl.use === "function") p = Promise.resolve(cl.use("downloads")); else if (cl && cl.downloads && typeof cl.downloads.save === "function") p = Promise.resolve(cl.downloads); } catch (e) { p = null; }
  if (!p) { yedek(); return Promise.resolve(); }
  return p.then(function (d) {
    if (d && typeof d.save === "function") return d.save({ filename: ad, data: c.metin }).then(function () { bildir("CSV hazırlandı (" + c.satirlar.length + " satır)"); }, function (e) { if (e && e.code === "declined") bildir("İndirme iptal edildi"); else yedek(); });
    yedek();
  }, function () { yedek(); });
}

/* ---- Panoya kopyalama ---- */
function kopyala(metin, ad) {
  function yedek() { bildir("Kopyalanamadı. Metni elle seçip kopyalayın"); }
  try { if (g.navigator && g.navigator.clipboard && g.navigator.clipboard.writeText) { g.navigator.clipboard.writeText(metin).then(function () { bildir(ad + " kopyalandı"); }, yedek); return; } } catch (e) { /* aşağıda yedek */ }
  yedek();
}
function kopyaDugme(metin, ad, etiket, id, tam) { return h("button", { "class": "btn kucuk", type: "button", id: id || null, "aria-label": tam || (ad + " kopyala"), onclick: function () { kopyala(metin, ad); } }, ikon("kopya"), etiket || "Kopyala"); }
function onizlemeChip() { return h("span", { "class": "chip uyari" }, "Önizleme"); }
function kartB(b, sag) { return h("h2", null, h("span", null, b), sag || null); }
function anahtarDugme(id, acik, degis, etiket) { return h("button", { "class": "anahtar", type: "button", role: "switch", id: id, "aria-checked": String(acik), "aria-label": etiket, onclick: function () { degis(!acik); } }); }
function seceneksatir(ad, acik, dugme) { return h("div", { "class": "anahtarlik" }, h("div", null, h("b", null, ad), acik ? h("div", { "class": "muted", style: "font-size:13.5px" }, acik) : null), dugme); }
function sonKullanimMetni(s) { return s ? MR.trTarih(s.slice(0, 10)) + " " + s.slice(11) : "Henüz kullanılmadı"; }

/* ---- MCP / Yapay zekâ ---- */
var MCP_URL = "https://mcp.magaza-radari.example/v1";
var MCP_AYAR = '{\n  "mcpServers": {\n    "magaza-radari": {\n      "type": "http",\n      "url": "' + MCP_URL + '",\n      "headers": { "Authorization": "Bearer ör_ANAHTARINIZ" }\n    }\n  }\n}';
var MCP_ARACLAR = [
  ["yeni_magazalar", "Belirli bir gün aralığında radara düşen mağazaları listeler.", "gun, platform, kategori, sehir, grup, limit"],
  ["magaza_ara", "Ad, alan adı, kategori veya şehre göre mağaza arar.", "q, platform, kategori, sehir, durum, limit"],
  ["magaza_detay", "Tek mağazanın kimliğini, durumunu ve iletişim kanalı türlerini verir.", "alan"],
  ["teknoloji_ozeti", "Sitede izi görülen ödeme, kargo ve pazarlama araçlarının oranlarını özetler.", "platform"],
  ["alarm_oku", "Kayıtlı alarm kurallarını ve son eşleşmeleri okur.", "girdi gerekmez"],
  ["liste_oku", "Kayıtlı listeleri ve içindeki mağazaları okur.", "liste_id"]
];
function mcpOrnekler() {
  var d7 = MR.suz(T.veri, Object.assign({}, MR.BOS_SUZGEC, { platform: "Ticimax", sehir: "İzmir" })), gun = 7;
  var a7 = d7.filter(function (m) { return MR.gunFark(MR.BUGUN, m.ilk_gorulme) <= 6; });
  if (!a7.length) { gun = 30; a7 = d7.filter(function (m) { return MR.gunFark(MR.BUGUN, m.ilk_gorulme) <= 29; }); }
  var ilk = MR.sirala(T.veri.filter(function (m) { return m.grup === "kisili" && m.kanallar.length; }), "yeni")[0] || null;
  return { gun: gun, liste: MR.sirala(a7, "yeni").slice(0, 4), kisili: ilk };
}
function ekranMcp() {
  var o = T.veri.length ? mcpOrnekler() : { gun: 7, liste: [], kisili: null };
  var sorular = ["Bu hafta İzmir'de açılan Ticimax mağazalarını listele", "Son 30 günde en çok yeni mağaza açılan üç kategoriyi söyle", "Yeni WooCommerce mağazalarından iletişim kanalı olanları göster", "Ticimax mağazalarında sitede izi görülen ödeme araçlarını özetle", "Kayıtlı alarmlarımın son eşleşmelerini sırala"];
  var soruKart = h("section", { "class": "kart" }, kartB("Örnek istemler", onizlemeChip()), h("p", { "class": "muted", style: "margin-bottom:6px" }, "Bağlantı kurulduğunda MCP destekli bir yapay zekâ uygulamasına bu biçimde yazılabilir."),
    sorular.map(function (q) { return h("div", { "class": "istem" }, h("q", null, q), kopyaDugme(q, "İstem", "Kopyala", null, "İstemi kopyala: " + q)); }));
  var yanit = o.liste.length ? h("div", { "class": "tablo-kap" }, h("table", { "class": "onizle" }, h("thead", null, h("tr", null, ["Mağaza", "Alan adı", "İlk görülme", "Kanal türleri"].map(function (t) { return h("th", { scope: "col" }, t); }))),
    h("tbody", null, o.liste.map(function (m) { return h("tr", null, h("td", null, m.ad), h("td", { "class": "mono" }, m.alan), h("td", { "class": "mono" }, MR.trTarih(m.ilk_gorulme)), h("td", null, kanalMetni(m))); })))) : h("p", { "class": "muted" }, T.veri.length ? "Örnek veride bu aralıkta eşleşme görünmüyor." : "Örnek veri yükleniyor.");
  var detay = o.kisili ? JSON.stringify({ alan: o.kisili.alan, iletisim: "kisi_ifadeli", kanal_turleri: o.kisili.kanallar.map(function (k) { return k.tur; }), iletisim_sayfasi_url: o.kisili.kanallar[0].kaynak_url }, null, 2) : "";
  var sekme = T.mcpSekme === "elle" ? "elle" : "eklenti";
  var kurulum = h("section", { "class": "kart yigin", id: "mcp-kurulum" }, kartB("Claude'da kurulum", onizlemeChip()),
    h("div", { "class": "segment", role: "group", "aria-label": "Kurulum yolu" }, [["eklenti", "Eklenti"], ["elle", "Elle MCP"]].map(function (x) { return h("button", { type: "button", "aria-pressed": String(sekme === x[0]), id: "mcp-sekme-" + x[0], onclick: function () { T.mcpSekme = x[0]; ciz(); } }, x[1]); })),
    sekme === "eklenti"
      ? h("ol", { "class": "adimlar" }, h("li", null, "Claude'da bağlayıcı veya eklenti ekleme ekranını açın."), h("li", null, "Listeden Mağaza Radarı eklentisini seçin. Eklenti şu an yayında değildir; bu adım planlanan akışı gösterir."), h("li", null, "Hesabınızla bağlanın. Gerekirse Ayarlar bölümündeki API anahtarı istenir."), h("li", null, "Bağlantı kurulunca aşağıdaki araçlar sohbette kullanılabilir hâle gelir."))
      : [h("ol", { "class": "adimlar" }, h("li", null, h("a", { href: "#/ayarlar/anahtarlar" }, "API anahtarları"), " bölümünden bir anahtar oluşturun."), h("li", null, "Aşağıdaki yapılandırmayı MCP istemcinizin ayar dosyasına ekleyin. ör_ANAHTARINIZ yerine kendi anahtarınızı yazın."), h("li", null, "İstemciyi yeniden başlatın. Alan adları istemciye göre değişebilir.")),
        h("pre", { "class": "kod", id: "mcp-ayar", tabindex: "0", "aria-label": "Örnek MCP yapılandırması" }, MCP_AYAR), h("div", null, kopyaDugme(MCP_AYAR, "Yapılandırma", "Yapılandırmayı kopyala", "mcp-kopya"))]);
  var araclar = h("section", { "class": "kart" }, kartB("Araç listesi", h("span", { "class": "chip" }, "Yalnız okuma")), h("p", { "class": "muted", style: "margin-bottom:6px" }, "Araçlar veri okur. Kayıt, liste veya alarm üzerinde değişiklik yapmaz."),
    MCP_ARACLAR.map(function (a) { return h("div", { "class": "arac-satir" }, h("code", null, a[0]), h("span", null, a[1]), h("span", { "class": "muted" }, h("span", { "class": "mono" }, a[2]))); }));
  var ornekYanit = h("section", { "class": "kart yigin" }, kartB("Örnek yanıt", ornekChip()),
    h("p", { "class": "muted" }, "“" + (o.gun === 7 ? "Bu hafta" : "Son 30 günde") + " İzmir'de açılan Ticimax mağazalarını listele” isteminin örnek veriyle verilebilecek yanıtı:"), yanit,
    detay ? [h("p", { "class": "muted" }, "magaza_detay yanıtı, yanında kişi adı ya da unvanı yazılı olduğu için değeri gösterilmeyen örnek bir kayıtta şu alanları içerir:"), h("pre", { "class": "kod", id: "mcp-detay", tabindex: "0", "aria-label": "Örnek magaza_detay yanıtı" }, detay)] : null);
  var sorumluluk = h("section", { "class": "kart yigin", id: "mcp-sorumluluk" }, kartB("İletişim bilgisi ve sorumluluk", h("span", { "class": "chip" }, "Taslak metin")),
    h("p", { "class": "kvkk" }, MR.KVKK),
    h("p", null, "Yanında kişi adı ya da unvanı yazılı kayıtlarda araç yanıtı iletişim değeri içermez. Yanıtta iki alan yer alır: kanal_turleri (ör. telefon, e-posta) ve iletisim_sayfasi_url (bilginin bulunduğu sayfanın bağlantısı)."),
    h("p", null, "Bu sayfanın kullanıcının kendi aracı veya ajanı ile okunması durumunda, okuma işleminin ve sonuçlarının sorumluluğu kullanıcıya aittir. Mağaza Radarı bu sayfaları okumaz ve sayfalardan alınan değerleri saklamaz."));
  return [baslik("MCP / Yapay zekâ", "Mağaza Radarı verisine, MCP destekli yapay zekâ uygulamalarından doğal dille ulaşmak için planlanan bağlantı.", h("a", { "class": "btn ana", href: "#/ayarlar/anahtarlar", id: "mcp-anahtar-git" }, ikon("arti"), "API anahtarı oluştur")),
    h("div", { "class": "bant bilgi", role: "note" }, "Önizleme: MCP bağlantısı ve eklenti henüz yayında değildir. Bu sayfa planlanan kullanımı örnek veriyle gösterir."),
    h("section", { "class": "kart yigin" }, kartB("Ne işe yarar", onizlemeChip()), h("p", null, "MCP, yapay zekâ uygulamalarının dış veri kaynaklarına standart bir yolla bağlanmasını sağlar. Mağaza Radarı bağlantısı kurulduğunda, yeni mağazaları, mağaza ayrıntılarını, sitede izi görülen araçları ve kayıtlı alarm ile listeleri sohbet içinden sorgulamak mümkün olur."), h("p", { "class": "muted" }, "Veri, panelde gördüğünüzle aynı kaynaktan gelir; yanıtlar aynı iletişim kurallarına tabidir.")),
    kurulum, soruKart, araclar, ornekYanit, sorumluluk];
}

/* ---- Ayarlar ---- */
var AYAR_SEKMELER = [["hesap", "Hesap"], ["paket", "Paket"], ["anahtarlar", "API anahtarları"], ["mcp", "MCP bağlantısı"], ["bildirim", "Bildirimler"]];
function ayarHesap() {
  var hata = h("div", { "class": "bant hata", role: "alert", id: "hesap-hata", style: "display:none" });
  var giris = h("input", { type: "text", id: "hesap-ad", value: S.hesapAd, maxlength: "40", autocomplete: "off" });
  function kaydetAd() {
    var v = String(giris.value || "").trim();
    if (!v) { hata.textContent = "Ad soyad boş bırakılamaz."; hata.style.display = ""; return; }
    hata.textContent = ""; hata.style.display = "none"; S.hesapAd = v.slice(0, 40); kaydet(); bildir("Profil kaydedildi (yalnız bu tarayıcıda)"); yanCiz(); ustCiz();
  }
  return [h("section", { "class": "kart yigin" }, kartB("Profil", ornekChip()),
      h("div", { "class": "formgrid" }, h("label", { "class": "alan", "for": "hesap-ad" }, "Ad soyad", giris), h("label", { "class": "alan", "for": "hesap-eposta" }, "E-posta", h("input", { type: "text", id: "hesap-eposta", value: "kullanici@ornek.example", disabled: true })), h("label", { "class": "alan", "for": "hesap-alan" }, "Çalışma alanı", h("input", { type: "text", id: "hesap-alan", value: "Örnek Çalışma Alanı", disabled: true }))),
      hata, h("div", null, h("button", { "class": "btn ana", type: "button", id: "hesap-kaydet", onclick: kaydetAd }, "Kaydet"))),
    h("div", { "class": "izgara2e" }, h("section", { "class": "kart yatay", style: "justify-content:space-between" }, h("div", null, h("h3", null, "Tema"), h("span", { "class": "muted" }, "Şu an: " + TEMA_AD[S.tema])), h("button", { "class": "btn", type: "button", id: "tema-ayar", onclick: temaDegis }, ikon("ay"), "Temayı değiştir")),
      h("section", { "class": "kart yatay", style: "justify-content:space-between" }, h("div", null, h("h3", null, "Kayıtlı durum"), h("span", { "class": "muted" }, "Süzgeç, favori, liste, kural ve anahtar kayıtları bu tarayıcıda durur.")), h("button", { "class": "btn tehlike", type: "button", id: "sifirla", onclick: function () { DEPO.sil(ANAHTAR); S = MR.durumTemizle(null); T.sayfa = 1; T.sec = []; T.taslakKural = null; T.yeniAnahtar = null; T.iptalId = ""; temaUygula(); kabukDurum(); bildir("Kayıtlı durum silindi"); yanCiz(); ustCiz(); ciz(); } }, ikon("sil"), "Kayıtlı durumu sil")))];
}
function ayarPaket() {
  var p = paket();
  function kul(ad, n, lim) { return h("div", null, h("div", { "class": "yatay", style: "justify-content:space-between" }, h("span", null, ad), h("span", { "class": "muted mono" }, n + " / " + lim.toLocaleString("tr-TR"))), h("div", { "class": "cubuk", role: "img", "aria-label": ad + ": " + n + " / " + lim }, h("i", { style: "width:" + Math.min(100, Math.round(n / lim * 100)) + "%" }))); }
  var kartlar = Object.keys(MR.PAKETLER).map(function (id) {
    var k = MR.PAKETLER[id], sc = id === S.paket;
    return h("article", { "class": "kart paket" + (sc ? " secili" : ""), "data-paket": id }, h("h2", null, k.ad), h("div", { "class": "fiyat" }, k.fiyat.toLocaleString("tr-TR") + " TL", h("small", null, " / ay")), h("ul", null, k.ozellik.map(function (o) { return h("li", null, "✓ " + o); })),
      h("button", { "class": "btn" + (sc ? "" : " ana"), type: "button", "aria-pressed": String(sc), disabled: sc ? true : null, onclick: function () { S.paket = id; kaydet(); bildir(k.ad + " paketi seçildi (örnek; ödeme bağlı değil)"); yanCiz(); ciz(); } }, sc ? "Mevcut paketiniz" : "Bu pakete geç"));
  });
  return [h("section", { "class": "kart yigin" }, kartBas("Kullanım: " + p.ad, h("span", { "class": "muted" }, "Bu ay")), kul("Alarm kuralı", S.kurallar.length, p.kural), kul("Kayıtlı liste", S.listeler.length, p.liste), kul("CSV satır sınırı (tek dosya)", Math.min(p.csv, MR.csvUret(T.veri, 0).toplam), p.csv)),
    h("div", { "class": "paketler" }, kartlar)];
}
function rastgele(n) { var a = "abcdefghijklmnopqrstuvwxyz0123456789", s = ""; for (var i = 0; i < n; i++) s += a.charAt(Math.floor(Math.random() * a.length)); return s; }
function ayarAnahtar() {
  var hata = h("div", { "class": "bant hata", role: "alert", id: "anahtar-hata", style: "display:none" });
  var giris = h("input", { type: "text", id: "anahtar-ad", maxlength: "40", placeholder: "Örn. Claude masaüstü", autocomplete: "off" });
  function uret() {
    var v = String(giris.value || "").trim();
    if (!v) { hata.textContent = "Anahtar için bir ad yazın."; hata.style.display = ""; return; }
    if (S.anahtarlar.length >= 10) { hata.textContent = "Önizlemede en fazla 10 anahtar tutulur. Bir anahtarı listeden kaldırın."; hata.style.display = ""; return; }
    var son4 = rastgele(4);
    S.anahtarlar.unshift({ id: uid("k-"), ad: v.slice(0, 40), onek: "ör_…" + son4, olusturma: MR.BUGUN, son: "", durum: "etkin" });
    T.yeniAnahtar = { ad: v.slice(0, 40), deger: "ör_örnek_" + rastgele(12) + son4 }; T.iptalId = ""; T.odak = ["id", "anahtar-kopya"]; kaydet(); yanCiz(); ciz();
  }
  var yeni = T.yeniAnahtar ? h("div", { "class": "yeni-anahtar", id: "yeni-anahtar", role: "status" }, h("b", null, "“" + T.yeniAnahtar.ad + "” anahtarı oluşturuldu"), h("div", { "class": "anahtar-deger", id: "yeni-anahtar-deger" }, T.yeniAnahtar.deger), h("p", { "class": "muted" }, "Anahtarı şimdi kopyalayın. Bu ekran kapanınca tam değer yeniden gösterilmez; yalnız ön eki saklanır. Bu örnek anahtar hiçbir yerde geçerli değildir."), h("div", { "class": "yatay" }, kopyaDugme(T.yeniAnahtar.deger, "Anahtar", "Anahtarı kopyala", "anahtar-kopya"), h("button", { "class": "btn kucuk", type: "button", id: "anahtar-kapat", onclick: function () { T.yeniAnahtar = null; T.odak = ["id", "anahtar-ad"]; ciz(); } }, "Kapat"))) : null;
  var liste = S.anahtarlar.length ? h("div", { role: "table", "aria-label": "API anahtarları" },
    h("div", { "class": "anahtar-satir baslik", role: "row" }, ["Ad", "Ön ek", "Son kullanım", "Durum", "İşlem"].map(function (t) { return h("span", { role: "columnheader" }, t); })),
    S.anahtarlar.map(function (a) {
      var etkin = a.durum === "etkin", soruyor = T.iptalId === a.id;
      var islem = etkin ? (soruyor ? h("span", { "class": "yatay" }, h("button", { "class": "btn kucuk tehlike", type: "button", "data-iptal-onay": a.id, "aria-label": "“" + a.ad + "” anahtarını iptal etmeyi onayla", onclick: function () { a.durum = "iptal"; T.iptalId = ""; T.odak = ["data-kaldir", a.id]; kaydet(); bildir("“" + a.ad + "” iptal edildi"); ciz(); } }, "Evet, iptal et"), h("button", { "class": "btn kucuk", type: "button", "aria-label": "“" + a.ad + "” için vazgeç", onclick: function () { T.iptalId = ""; T.odak = ["data-iptal", a.id]; ciz(); } }, "Vazgeç"))
          : h("button", { "class": "btn kucuk tehlike", type: "button", "data-iptal": a.id, "aria-label": "“" + a.ad + "” anahtarını iptal et", onclick: function () { T.iptalId = a.id; T.odak = ["data-iptal-onay", a.id]; ciz(); } }, "İptal et"))
        : h("button", { "class": "btn kucuk", type: "button", "data-kaldir": a.id, "aria-label": "“" + a.ad + "” anahtarını listeden kaldır", onclick: function () { S.anahtarlar = S.anahtarlar.filter(function (x) { return x.id !== a.id; }); kaydet(); bildir("Anahtar listeden kaldırıldı"); ciz(); } }, "Listeden kaldır");
      return h("div", { "class": "anahtar-satir", role: "row", "data-anahtar": a.id }, h("span", { role: "cell" }, h("b", null, a.ad), h("div", { "class": "muted", style: "font-size:12.5px" }, "Oluşturma: " + MR.trTarih(a.olusturma))), h("span", { role: "cell", "class": "mono" }, a.onek), h("span", { role: "cell", "class": "muted" }, sonKullanimMetni(a.son)), h("span", { role: "cell" }, h("span", { "class": "chip " + (etkin ? "acik" : "") }, etkin ? "Etkin" : "İptal edildi")), h("span", { role: "cell" }, islem));
    })) : h("p", { "class": "muted" }, "Anahtar bulunmuyor. Yukarıdan bir ad yazıp oluşturabilirsiniz.");
  return [h("div", { "class": "bant bilgi", role: "note" }, "Önizleme: gerçek anahtar üretilmez. Gösterilen değerler örnektir ve hiçbir yerde geçerli değildir."),
    h("section", { "class": "kart yigin" }, kartB("Yeni anahtar", onizlemeChip()), h("div", { "class": "arama" }, h("label", { "class": "alan", "for": "anahtar-ad" }, "Anahtar adı", giris), h("button", { "class": "btn ana", type: "button", id: "anahtar-uret", onclick: uret }, ikon("arti"), "Anahtar oluştur")), hata, yeni),
    h("section", { "class": "kart yigin" }, kartB("Anahtarlarım", h("span", { "class": "muted mono" }, S.anahtarlar.length + " / 10")), liste)];
}
function enSonKullanim() { var m = ""; S.anahtarlar.forEach(function (a) { if (a.durum === "etkin" && a.son && a.son > m) m = a.son; }); return m; }
var MCP_ISTEKLER = [["2026-12-15 14:32", "yeni_magazalar", "Claude (örnek)", "12 kayıt"], ["2026-12-15 14:31", "magaza_ara", "Claude (örnek)", "4 kayıt"], ["2026-12-15 14:30", "teknoloji_ozeti", "Claude (örnek)", "özet"], ["2026-12-14 09:05", "alarm_oku", "Claude (örnek)", "3 kural"], ["2026-12-13 17:48", "magaza_detay", "Claude (örnek)", "1 kayıt"]];
function ayarMcp() {
  var etkin = S.anahtarlar.filter(function (a) { return a.durum === "etkin"; }).length, son = enSonKullanim(), acik = S.mcpAcik;
  return [h("div", { "class": "bant bilgi", role: "note" }, "Önizleme: gerçek istek alınmaz. Bağlantı durumu ve istek satırları örnektir."),
    h("section", { "class": "kart yigin" }, kartB("Bağlantı durumu", ornekChip()),
      h("div", { "class": "anahtarlik" }, h("div", null, h("b", null, h("span", { "class": "durum-nokta" + (acik ? "" : " kapali"), "aria-hidden": "true" }), acik ? "MCP erişimi açık" : "MCP erişimi kapalı"), h("div", { "class": "muted", style: "font-size:13.5px" }, acik ? "Etkin anahtarla gelen istekler yanıtlanır." : "Anahtarlar etkin kalsa da istekler yanıtlanmaz.")), anahtarDugme("mcp-ac", acik, function (v) { S.mcpAcik = v; kaydet(); ciz(); }, "MCP erişimi")),
      h("dl", { "class": "ozet" }, h("dt", null, "Etkin anahtar"), h("dd", { "class": "mono", id: "mcp-etkin-say" }, String(etkin)), h("dt", null, "Son kullanım"), h("dd", { "class": "mono", id: "mcp-son" }, son ? sonKullanimMetni(son) : "Henüz istek alınmadı"), h("dt", null, "Uç nokta"), h("dd", { "class": "mono" }, MCP_URL)),
      h("div", { "class": "yatay" }, h("a", { "class": "btn kucuk", href: "#/mcp" }, "Kurulum rehberi"), h("a", { "class": "btn kucuk", href: "#/ayarlar/anahtarlar" }, "API anahtarları"))),
    h("section", { "class": "kart" }, kartB("Son istekler", ornekChip()),
      h("div", { "class": "tablo-kap", style: acik ? null : "opacity:.55" }, h("table", { "class": "onizle", id: "mcp-istekler" }, h("thead", null, h("tr", null, ["Zaman", "Araç", "Anahtar", "Sonuç"].map(function (t) { return h("th", { scope: "col" }, t); }))), h("tbody", null, MCP_ISTEKLER.map(function (r) { return h("tr", null, h("td", { "class": "mono" }, MR.trTarih(r[0].slice(0, 10)) + " " + r[0].slice(11)), h("td", { "class": "mono" }, r[1]), h("td", null, r[2]), h("td", null, r[3])); })))))];
}
function ayarBildirim() {
  var b = S.bildirim, yeniN = T.veri.length ? MR.pencere(T.veri, 0, 0).length : 0, esles = T.veri.length ? MR.bildirimler(T.veri, S.kurallar, 1).length : 0;
  var ornek = T.veri.length ? MR.sirala(MR.pencere(T.veri, 0, 1), "yeni").slice(0, 5) : [];
  function degis(k, v) { S.bildirim[k] = v; kaydet(); ciz(); }
  return [h("div", { "class": "bant bilgi", role: "note" }, "E-posta gönderimi bu taslakta bağlı değildir. Tercihler yalnız bu tarayıcıda saklanır."),
    h("section", { "class": "kart yigin" }, kartB("Günlük e-posta özeti", onizlemeChip()),
      seceneksatir("Günlük özet", "Yeni mağazalar ve alarm eşleşmeleri tek e-postada.", anahtarDugme("bild-gunluk", b.gunluk, function (v) { degis("gunluk", v); }, "Günlük e-posta özeti")),
      h("div", { "class": "formgrid" }, secici("bild-saat", "Gönderim saati", ["07:00", "08:00", "09:00", "18:00"], b.saat, function (v) { degis("saat", v); }), secici("bild-kapsam", "İçerik", [["alarm", "Yalnız alarm eşleşmeleri"], ["tum", "Tüm yeni mağazalar"]], b.kapsam, function (v) { degis("kapsam", v); }), h("label", { "class": "alan", "for": "bild-alici" }, "Alıcı", h("input", { type: "text", id: "bild-alici", value: "kullanici@ornek.example", disabled: true }))),
      seceneksatir("Haftalık pazar özeti", "Pazartesi günü, önceki haftanın platform ve kategori dağılımı.", anahtarDugme("bild-haftalik", b.haftalik, function (v) { degis("haftalik", v); }, "Haftalık pazar özeti"))),
    h("section", { "class": "kart yigin", id: "eposta-onizleme" }, kartB("Örnek e-posta", ornekChip()),
      b.gunluk ? [h("div", null, h("b", null, "Konu: Mağaza Radarı, bugün " + yeniN + " yeni mağaza, " + esles + " alarm eşleşmesi"), h("div", { "class": "muted", style: "font-size:13.5px" }, "Gönderim saati " + b.saat + (b.kapsam === "alarm" ? " · yalnız alarm eşleşmeleri" : " · tüm yeni mağazalar"))),
        ornek.length ? h("ul", { "class": "yigin", style: "gap:4px" }, ornek.map(function (m) { return h("li", null, h("b", null, m.ad), h("span", { "class": "muted mono" }, "  " + m.alan)); })) : h("p", { "class": "muted" }, "Örnek veride son iki günde yeni mağaza görünmüyor."),
        h("p", { "class": "muted", style: "font-size:13px" }, "E-postada yalnız mağaza adı, alan adı ve panel bağlantısı yer alır; iletişim değeri yer almaz.")]
      : h("p", { "class": "muted" }, "Günlük özet kapalı. Açıldığında e-posta bu biçimde olur."))];
}
function ekranAyarlar(sek) {
  var bilinen = AYAR_SEKMELER.some(function (x) { return x[0] === sek; }); if (!bilinen) sek = "hesap";
  var govde = sek === "paket" ? ayarPaket() : sek === "anahtarlar" ? ayarAnahtar() : sek === "mcp" ? ayarMcp() : sek === "bildirim" ? ayarBildirim() : ayarHesap();
  return [baslik("Ayarlar", "Hesap, paket, API anahtarları, MCP bağlantısı ve bildirim tercihleri."),
    DEPO.kalici() ? null : h("div", { "class": "bant hata", role: "alert" }, "Tarayıcı kaydı kullanılamıyor. Favori, liste, kural ve anahtarlar yalnız bu oturum boyunca durur."),
    h("div", { "class": "bant bilgi" }, "Ödeme ve gerçek hesap bu taslakta bağlı değildir. Ayarlar yalnız bu tarayıcıda saklanır."),
    h("nav", { "class": "sekmeler", "aria-label": "Ayar bölümleri" }, AYAR_SEKMELER.map(function (a) { return h("a", { href: "#/ayarlar/" + a[0], "data-sekme": a[0], "aria-current": a[0] === sek ? "page" : null }, a[1]); })),
    govde];
}

/* ---- yönlendirme ve açılış ---- */
function rotaOku() { var p = String(g.location.hash || "").replace(/^#\/?/, "").split("/"); return [p[0] || "", p[1] || ""]; }
function odakAnahtari() { var e = doc.activeElement; if (!e || e === doc.body || !e.getAttribute) return null; var k = ["id", "data-iptal", "data-iptal-onay", "data-kaldir"]; for (var i = 0; i < k.length; i++) { var v = e.getAttribute(k[i]); if (v) return [k[i], v]; } return null; }
function odakGeri(a) { if (!a || !ANA || !ANA.querySelectorAll) return; var l = ANA.querySelectorAll("[" + a[0] + "]"); for (var i = 0; i < l.length; i++) if (l[i].getAttribute(a[0]) === a[1]) { if (l[i].focus) l[i].focus(); return; } }
function ciz() {
  var oncekiOdak = odakAnahtari(), onceRota = T.rota[0], onceAlt = T.rota[1];
  T.rota = rotaOku(); var r = T.rota, ic;
  if (!(r[0] === "ayarlar" && r[1] === "anahtarlar")) { T.yeniAnahtar = null; T.iptalId = ""; }
  if (r[0] === "yeni") ic = ekranYeni(); else if (r[0] === "magazalar") ic = ekranMagazalar(); else if (r[0] === "pazar") ic = ekranPazar(); else if (r[0] === "teknoloji") ic = ekranTeknoloji();
  else if (r[0] === "listeler") ic = ekranListeler(r[1]); else if (r[0] === "alarmlar") ic = ekranAlarmlar(); else if (r[0] === "disa-aktar") ic = ekranDisaAktar(); else if (r[0] === "ayarlar") ic = ekranAyarlar(r[1]); else if (r[0] === "mcp") ic = ekranMcp(); else { r[0] = ""; ic = ekranGenel(); }
  koy(ANA, h("div", { "class": "icerik" }, ic));
  if (r[0] === "magazalar" && T.yuk === "hazir") sonucCiz();
  yanCiz(); ustCiz(); kabukDurum();
  var ayni = r[0] === onceRota && (r[0] === "ayarlar" || r[0] === "mcp") && r[1] === onceAlt;
  if (T.odak) { var oz = T.odak; T.odak = null; odakGeri(oz); } else if (ayni && oncekiOdak) odakGeri(oncekiOdak);
}
function kabuk() {
  APP = h("div", { "class": "app", id: "app" });
  YAN = h("aside", { "class": "yan", id: "yan", "aria-label": "Kenar çubuğu" }); UST = h("header", { "class": "ust" }); ANA = h("main", { id: "ana", tabindex: "-1" });
  CEK = h("div", { id: "cek-kok" }); PAL = h("div", { id: "pal-kok" }); TOAST = h("div", { "class": "bildirim", role: "status", "aria-live": "polite" });
  ekle(APP, [YAN, h("div", { "class": "yan-ort", onclick: function () { T.menu = false; kabukDurum(); } }), h("div", { "class": "ana-kol" }, UST, ANA)]);
  koy(doc.getElementById("kok"), APP, CEK, PAL, TOAST);
}
function yukle() {
  T.yuk = "yukleniyor"; ciz();
  g.setTimeout(function () {
    try { if (!T.denendi && /[?&]durum=hata/.test(String(g.location.search || ""))) { T.denendi = true; throw new Error("sınama hatası"); } T.denendi = true; T.veri = MR.veriUret(); T.yuk = "hazir"; } catch (e) { T.yuk = "hata"; }
    ciz(); if (T.cekmece) cekCiz();
  }, g.__YUKLEME_MS != null ? g.__YUKLEME_MS : 350);
}
function tusBas(e) {
  var k = e.key;
  if ((e.metaKey || e.ctrlKey) && (k === "k" || k === "K")) { if (e.preventDefault) e.preventDefault(); if (T.palet) paletKapat(); else paletAc(); return; }
  if (k === "Escape") { if (T.palet) paletKapat(); else if (T.cekmece) cekKapat(); else if (T.zil || T.kul) { T.zil = false; T.kul = false; ustCiz(); } else if (T.menu) { T.menu = false; kabukDurum(); } }
}
function disTik(e) { if ((T.zil || T.kul) && !icinde(e.target, "acilir-kap")) { T.zil = false; T.kul = false; ustCiz(); } }
function basla() {
  T.rota = rotaOku(); temaUygula(); kabuk(); kabukDurum();
  var atla = doc.getElementById("atla");
  if (atla) atla.addEventListener("click", function (e) { if (e.preventDefault) e.preventDefault(); if (ANA && ANA.focus) ANA.focus(); });
  g.addEventListener("hashchange", function () { ciz(); if (ANA.focus) ANA.focus(); });
  doc.addEventListener("keydown", tusBas); doc.addEventListener("click", disTik);
  yukle();
}
g.MRUI = { S: function () { return S; }, T: T, ciz: ciz, yukle: yukle, listeOlustur: listeOlustur, favDegis: favDegis, temaDegis: temaDegis, darDegis: darDegis, cekAc: cekAc, cekKapat: cekKapat, paletAc: paletAc, paletKapat: paletKapat, secDegis: secDegis, topluListeye: topluListeye, csvIndir: csvIndir, filtreliSonuc: filtreliSonuc, disaKapsam: disaKapsam, sonucCiz: sonucCiz, suzgecDegis: suzgecDegis, tusBas: tusBas, basla: basla };
if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", basla); else basla();
})(typeof window !== "undefined" ? window : globalThis);
