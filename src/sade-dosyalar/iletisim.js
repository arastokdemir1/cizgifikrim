/* İletişim formu. Canlıda submit-lead'e yazar; cizgifikrim.net dışında (önizleme) ağa hiçbir şey göndermez.
   Yalnız ok===true başarıdır. Aynı sözleşme: vitrin_istasyon_proje/faz1/form_sozlesmesi.md. Anahtar herkese açık anon anahtarıdır. */
(() => {
  const form = document.querySelector("[data-form]"); if (!form) return;
  const UC = "https://iekdktdhhryqewvcrnmr.supabase.co/functions/v1/submit-lead", ANAHTAR = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlla2RrdGRoaHJ5cWV3dmNybm1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQzMTA4NjIsImV4cCI6MjA5OTg4Njg2Mn0.1R70BzCmDdXbTpVGGk19y9ThY9n7dDJ7SMcJWc5Uhl4", SURUM = "iletisim-2026-12";
  const canli = /^(www\.)?cizgifikrim\.net$/.test(location.hostname), bolum = form.closest(".iletisim"), tesekkur = document.querySelector("[data-tesekkur]");
  const $ = (s) => form.querySelector(s), f = (n) => form.elements[n], deger = (n) => f(n).value.trim(), LINK = /https?:\/\/|www\./gi, say = (s) => (s.match(LINK) || []).length;
  const KONU = {
    fikir: { ad: "Yeni bir fikir", soru: "Fikriniz ne?", ornek: "Ne yapsın, kim kullansın? Birkaç cümle yeter." },
    web: { ad: "Web sitesi", soru: "Nasıl bir site istiyorsunuz?", ornek: "Ne iş yaptığınızı ve sitede neyin olmasını istediğinizi yazın.", slug: "web-sitesi-ve-e-ticaret" },
    urun: { ad: "Ürünlerimiz", soru: "Nasıl yardımcı olalım?", ornek: "Ne yapmak istediğinizi ve ne olduğunu yazın." },
    baska: { ad: "Başka bir konu", soru: "Mesajınız", ornek: "Aklınızdakini yazın." }
  };
  // Sunucuya giden değerler iki dilde aynıdır (k.ad, message eki); yalnız ekranda görünen yazı değişir.
  const en = document.documentElement.lang === "en", S = (tr, ing) => (en ? ing : tr);
  if (en) {
    Object.assign(KONU.fikir, { baslik: "A new idea", soru: "What is your idea?", ornek: "What should it do and who is it for? A few sentences are enough." });
    Object.assign(KONU.web, { baslik: "Website", soru: "What kind of website do you want?", ornek: "Tell us what your business does and what you want on the site." });
    Object.assign(KONU.urun, { baslik: "Our products", soru: "How can we help?", ornek: "Tell us what you are trying to do and what happens." });
    Object.assign(KONU.baska, { baslik: "Something else", soru: "Your message", ornek: "Write what is on your mind." });
  }
  const konu = () => f("konu").value;
  const goster = () => { const k = KONU[konu()]; form.querySelectorAll("[data-icin]").forEach((e) => (e.hidden = e.dataset.icin !== konu())); $("[data-soru]").textContent = k.soru; f("mesaj").placeholder = k.ornek; isik(); };

  /* Doldurdukça arkadaki evren aydınlanır. */
  const isik = () => { const n = ["mesaj", "ad", "eposta"].filter((a) => !KURAL[a]()).length + (f("okudum").checked ? 1 : 0); bolum.style.setProperty("--isik", n / 4); $("[data-sayac]").textContent = f("mesaj").value.length > 1500 ? `${f("mesaj").value.length} / 2000` : ""; };

  const KURAL = {
    isletme: () => (konu() === "web" && say(deger("isletme")) ? S("Buraya işletmenin adını yazın. Site adresi için yandaki alan var.", "Write the business name here. There is a separate field for the site address.") : ""),
    mesaj: () => (deger("mesaj").length < 10 ? S("Birkaç cümle yazın, en az 10 karakter.", "Write a few sentences, at least 10 characters.") : say(metin()) > 2 ? S("En fazla 2 bağlantı ekleyebilirsiniz.", "You can add up to 2 links.") : ""),
    ad: () => (deger("ad").length < 2 ? S("Adınızı yazın.", "Write your name.") : say(deger("ad")) ? S("Ad alanına bağlantı yazmayın.", "Do not put a link in the name field.") : ""),
    eposta: () => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(deger("eposta")) ? "" : S("Geçerli bir e-posta adresi yazın.", "Write a valid email address.")),
    okudum: () => (f("okudum").checked ? "" : S("Göndermek için bu kutuyu işaretleyin.", "Tick this box to send."))
  };
  const metin = () => deger("mesaj") + (konu() === "web" && deger("site") ? `\n\nBugünkü site: ${deger("site")}` : "");
  const hata = (n, m) => { const e = document.getElementById(`h-${n}`); e.textContent = m; e.hidden = !m; m ? f(n).setAttribute("aria-invalid", "true") : f(n).removeAttribute("aria-invalid"); return m; };
  for (const n in KURAL) {
    f(n).addEventListener("change", () => { if (n === "okudum" || deger(n)) hata(n, KURAL[n]()); });
    f(n).addEventListener("input", () => { if (f(n).hasAttribute("aria-invalid")) hata(n, KURAL[n]()); });
  }
  form.addEventListener("input", isik);
  form.querySelectorAll("[name=konu]").forEach((r) => r.addEventListener("change", goster));
  const q = new URLSearchParams(location.search).get("konu"); if (Object.hasOwn(KONU, q || "")) f("konu").value = q;

  /* Jeton: ilk dokunuşta alınır, sunucu en az 3 saniye eski olmasını ister. */
  const bekle = (ms) => new Promise((r) => setTimeout(r, ms)), bas = { apikey: ANAHTAR, Authorization: `Bearer ${ANAHTAR}` };
  let jeton = null, alindi = 0;
  const iste = (o = {}) => fetch(UC, { ...o, cache: "no-store", signal: AbortSignal.timeout(20000) });
  const jetonAl = () => (jeton = iste({ headers: bas }).then((r) => r.json()).then((j) => { alindi = performance.now(); return j.token || null; }).catch(() => null));
  if (canli) form.addEventListener("focusin", () => { if (!jeton) jetonAl(); });
  const yolla = async (g) => {
    if (!canli) { await bekle(900); return /^hata@/.test(g.email) ? { hata: "server_error" } : { ok: true }; }
    const t = await (jeton || jetonAl()); if (!t) { jeton = null; return { hata: "ag" }; }
    await bekle(Math.max(0, 3600 - (performance.now() - alindi)));
    try { const r = await iste({ method: "POST", headers: { ...bas, "Content-Type": "application/json" }, body: JSON.stringify({ ...g, form_token: t }) }), j = await r.json().catch(() => ({})); if (r.ok && j.ok === true) return { ok: true }; jeton = null; return { hata: String(j.error || "") }; }
    catch { jeton = null; return { hata: "ag" }; }
  };

  const dugme = $("button[type=submit]"), genel = $("[data-genel]"), yazi = dugme.textContent; let mesgul = false;
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); if (mesgul) return;
    const kotu = Object.keys(KURAL).filter((n) => hata(n, KURAL[n]())); if (kotu.length) return f(kotu[0]).focus();
    const k = KONU[konu()], slug = konu() === "urun" ? f("urun").value : k.slug;
    const g = { kind: konu() === "web" ? "quote" : "contact", subject: k.ad, name: deger("ad"), email: deger("eposta"), message: metin(), consent: true, consent_version: SURUM, website: f("website").value, source_page: location.pathname };
    if (slug) g.service_slug = slug; if (konu() === "web" && deger("isletme")) g.company = deger("isletme");
    mesgul = true; genel.hidden = true; dugme.setAttribute("aria-disabled", "true"); dugme.textContent = S("Gönderiliyor", "Sending");
    let r = await yolla(g); if (/^(token|too_fast)/.test(r.hata || "")) r = await yolla(g);
    mesgul = false; dugme.removeAttribute("aria-disabled"); dugme.textContent = yazi;
    if (r.ok) {
      tesekkur.querySelector("h2").textContent = `${S("Teşekkürler", "Thank you")}, ${g.name.split(/\s+/)[0]}.`; tesekkur.querySelector("[data-adres]").textContent = g.email;
      bolum.style.setProperty("--boy", `${form.parentElement.offsetHeight}px`); form.hidden = true; tesekkur.hidden = false; bolum.classList.add("gonderildi"); tesekkur.focus({ preventScroll: true });
      if (tesekkur.getBoundingClientRect().top < 80) tesekkur.scrollIntoView({ block: "center" });
      return form.reset();
    }
    genel.firstElementChild.textContent = r.hata === "rate_limited" || r.hata === "busy" ? S("Kısa sürede çok deneme oldu. Biraz sonra yeniden deneyin.", "Too many attempts in a short time. Please try again a little later.") : S("Mesajınız gönderilemedi. Yazdıklarınız duruyor, yeniden deneyebilirsiniz.", "Your message could not be sent. What you wrote is still here and you can try again.");
    genel.lastElementChild.href = `mailto:hello@cizgifikrim.net?subject=${encodeURIComponent(k.baslik || k.ad)}&body=${encodeURIComponent(g.message)}`;
    genel.hidden = false; genel.focus();
  });
  if (!canli) $("[data-onizleme]").hidden = false;
  goster(); dugme.disabled = false;
})();
