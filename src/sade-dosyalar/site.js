/* Menü, e-posta kopyalama ve ilk ekran yazısının yeri (sahne o alanda noktaları kısar). */
(() => {
  const kok = document.documentElement, T = kok.lang === "en" ? { menu: "Menu", kapat: "Close", tamam: "Copied", olmadi: "Could not copy" } : { menu: "Menü", kapat: "Kapat", tamam: "Kopyalandı", olmadi: "Kopyalanamadı" }, dugme = document.querySelector(".cep"), menu = document.getElementById("menu"), soz = document.querySelector(".soz");
  if (soz) window.yaziKutusu = () => { if (+kok.style.getPropertyValue("--k") > 0.12) return []; const r = soz.getBoundingClientRect(), g = Math.min(r.width, 640), x = r.left + (r.width - g) / 2; return [{ x: x - 32, y: r.top - 24, w: g + 64, h: r.height + 48 }]; };
  const ac = (a) => { kok.classList.toggle("menu-acik", a); dugme.setAttribute("aria-expanded", a); dugme.textContent = a ? T.kapat : T.menu; document.querySelectorAll("main,footer").forEach((e) => (e.inert = a)); };
  dugme.addEventListener("click", () => ac(!kok.classList.contains("menu-acik")));
  menu.addEventListener("click", (e) => { if (e.target === menu) ac(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && kok.classList.contains("menu-acik")) { ac(false); dugme.focus(); } });
  matchMedia("(min-width:761px)").addEventListener("change", () => ac(false));
  addEventListener("pageshow", (e) => { if (e.persisted) ac(false); });
  /* Dil seçici <details>: JavaScript olmadan da açılır; burada Esc, dışarı tıklama ve odağın çıkması kapatır. */
  const dil = document.querySelector("details.dil");
  if (dil) {
    addEventListener("pointerdown", (e) => { if (!dil.contains(e.target)) dil.open = false; });
    dil.addEventListener("keydown", (e) => { if (e.key === "Escape" && dil.open) { e.stopPropagation(); dil.open = false; dil.querySelector("summary").focus(); } });
    dil.addEventListener("focusout", (e) => { if (e.relatedTarget && !dil.contains(e.relatedTarget)) dil.open = false; });
    addEventListener("pageshow", () => (dil.open = false));
    dugme.addEventListener("click", () => (dil.open = false));
  }
  const kopya = document.querySelector("[data-kopya]");
  if (kopya) { const ilk = kopya.textContent; kopya.setAttribute("aria-live", "polite"); kopya.addEventListener("click", async () => { try { await navigator.clipboard.writeText(kopya.dataset.kopya); kopya.textContent = T.tamam; } catch { kopya.textContent = T.olmadi; } setTimeout(() => (kopya.textContent = ilk), 2000); }); }
})();

/* Denenebilir sohbet, mutfak seviyeleri ve ana sayfada beyaz bölümün menüsü. */
(() => {
  const az = matchMedia("(prefers-reduced-motion: reduce)").matches, kok = document.documentElement;
  for (const d of document.querySelectorAll(".dene")) {
    const akis = d.querySelector(".dene-akis"); let sira = Promise.resolve();
    const ekle = (sinif, yazi) => { const p = document.createElement("p"); p.className = sinif; if (yazi) p.textContent = yazi; akis.append(p); akis.scrollTop = akis.scrollHeight; return p; };
    d.addEventListener("click", (e) => { const b = e.target.closest("button[data-yanit]"); if (!b) return;
      sira = sira.then(() => new Promise((bitti) => { ekle("ben", b.textContent); if (az) { ekle("o", b.dataset.yanit); return bitti(); }
        const y = ekle("o yaziyor"); y.setAttribute("aria-hidden", "true"); y.append(...[0, 1, 2].map(() => document.createElement("i"))); setTimeout(() => { y.remove(); ekle("o", b.dataset.yanit); bitti(); }, 750); })); });
  }
  // Kutu ekrana gelince ilk soru kendiliğinden sorulur; ziyaretçi önce davranırsa araya girmez.
  const g = new IntersectionObserver((l) => l.forEach((x) => { if (!x.isIntersecting) return; g.unobserve(x.target); if (!x.target.querySelector(".ben")) setTimeout(() => { if (!x.target.querySelector(".ben")) x.target.querySelector("button[data-yanit]").click(); }, az ? 0 : 900); }), { threshold: 0.6 });
  document.querySelectorAll(".dene").forEach((d) => g.observe(d));
  const sec = document.querySelector(".seviye-sec");
  if (sec) sec.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; [...sec.children].forEach((x) => x.setAttribute("aria-pressed", x === b)); document.querySelectorAll(".seviye-gorsel img").forEach((x, i) => x.classList.toggle("acik", i === +b.dataset.sev)); });
  const beyaz = document.querySelector(".beyaz");
  if (beyaz) { let n = 0; const bak = () => { n = 0; kok.classList.toggle("beyazda", beyaz.getBoundingClientRect().top < 1 && (!kok.classList.contains("canli") || +kok.style.getPropertyValue("--k") > 0.99)); }; const iste = () => { n ||= requestAnimationFrame(bak); }; addEventListener("scroll", iste, { passive: true }); addEventListener("resize", iste); addEventListener("ucus", iste); bak(); }
})();

/* Hareket: ekrana girince belirme, kaydırmayla aydınlanan cümle, hafif derinlik. Hareket azaltmada çalışmaz. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hepsi = (s) => [...document.querySelectorAll(s)], sinir = (x) => Math.min(1, Math.max(0, x)), kok = document.documentElement;
  const goz = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting || x.boundingClientRect.top < 0) { x.target.classList.add("geldi"); goz.unobserve(x.target); } }), { rootMargin: "100000px 0px 4% 0px" });
  for (const s of [".kartlar > a", ".adimlar li", ".satir .metin", ".satir .kare", ".buyuk .kare", ".diger", ".kapanis h2", ".galeri li", ".ozellikler li", ".bolum-bas", ".sss", ".ikili > div", ".uzun", ".dene", ".seviye-gorsel"]) hepsi(s).forEach((e, i) => { if (/( ?> a|li|> div)$/.test(s)) e.style.setProperty("--g", `${(i % 3) * 0.06}s`); e.classList.add("gel"); goz.observe(e); });

  const p = document.getElementById("tanitim");
  if (p) p.innerHTML = p.textContent.split(" ").map((w) => `<span>${w}</span>`).join(" ");
  const sozcuk = p ? [...p.children] : [], kay = [...hepsi(".kare").map((k) => [k, k.firstElementChild, innerWidth < 761 ? 10 : 20]), ...hepsi(".kapanis").map((k) => [k, k.querySelector(".gok"), 70])];
  let bekle = 0;
  const guncelle = () => {
    bekle = 0; const Y = innerHeight;
    if (p) {
      const t = kok.classList.contains("canli") ? sinir((+kok.style.getPropertyValue("--k") - 0.3) / 0.24) : 1;
      sozcuk.forEach((s, i) => s.style.setProperty("--a", sinir(t * (sozcuk.length + 3) - i).toFixed(3)));
    }
    for (const [kap, e, m] of kay) { const q = kap.getBoundingClientRect(); if (q.bottom > -100 && q.top < Y + 100) e.style.setProperty("--kay", (Math.max(-1, Math.min(1, (q.top + q.height / 2 - Y / 2) / Y)) * m).toFixed(1)); }
  };
  const iste = () => { if (!bekle) bekle = requestAnimationFrame(guncelle); };
  addEventListener("scroll", iste, { passive: true }); addEventListener("resize", iste); addEventListener("ucus", iste); guncelle();
})();

/* Ana sayfada önce ağ iner; aşağıdaki görseller ağ tamamlanınca, ilk kaydırmada ya da en geç 25 saniyede yüklenir. */
(() => {
  const kok = document.documentElement; if (!kok.classList.contains("ana")) return;
  let oldu = false;
  const yukle = () => { if (oldu) return; oldu = true; kok.classList.add("sonra"); document.querySelectorAll("img[data-src]").forEach((i) => { i.src = i.dataset.src; i.removeAttribute("data-src"); }); };
  addEventListener("agindi", yukle); addEventListener("scroll", () => { if (scrollY > 30) yukle(); }, { passive: true });
  addEventListener("keydown", (e) => { if (e.key === "Tab") yukle(); }); setTimeout(yukle, 25000);
  if (scrollY > 30) yukle();
})();

/* Hizmetler sayfasındaki sessiz video: yalnız görünürken oynar; "hareketi azalt" açıksa hiç oynamaz, kare görünür. */
(() => {
  const v = document.querySelector(".ornek video");
  if (!v || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const en = document.documentElement.lang === "en", d = document.createElement("button");
  let durdu = false;
  d.type = "button"; d.className = "durdur";
  const yaz = () => { d.textContent = durdu ? (en ? "Play the video" : "Videoyu oynat") : (en ? "Pause the video" : "Videoyu durdur"); };
  d.addEventListener("click", () => { durdu = !durdu; durdu ? v.pause() : v.play().catch(() => {}); yaz(); });
  yaz(); v.after(d);
  new IntersectionObserver(([g]) => { if (g.isIntersecting && !durdu) v.play().catch(() => {}); else v.pause(); }, { threshold: .35 }).observe(v);
})();
