/* Evren sahnesi. Ham WebGL; dış kütüphane ve istek yok. İki sürüm:
   ?s=a (varsayılan) eğik sarmal galaksi (veri/galaksi/) · ?s=b kenarı görünmeyen kozmik ağ (veri/) + minik diskler.
   İki sürümde de veri ÜRETİLMİŞTİR, gerçek gözlem değildir.
   Yazı katmanıyla arayüz: <html> --k (0..1), sınıflar "duragan" / "bekliyor"; window.yaziKutusu() -> [{x,y,w,h}] (css px). */
(() => {
  "use strict";
  const kok = document.documentElement;
  const tuval = document.getElementById("sahne");
  const yol = document.getElementById("ucus");
  if (!tuval) return;
  const sorgu = new URLSearchParams(location.search);
  const dar = matchMedia("(max-width: 700px)").matches;
  const azalt = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const B = true;   // donuk B kopyası: her zaman sönük ağ
  const ISIK = Number(sorgu.get("isik")) || 1;          // deneme: telefonda uçuş ışığının gücü (?isik=2)
  const poster = document.createElement("img");
  poster.id = "poster"; poster.alt = document.documentElement.lang === "en" ? (B ? "A cosmic web of galaxy filaments on black" : "A tilted spiral galaxy on black") : B ? "Siyah zeminde galaksi ipliklerinden oluşan kozmik ağ" : "Siyah zeminde eğik duran sarmal galaksi";
  tuval.after(poster);
  const duragan = () => { poster.src = `/poster-${B ? "b" : "a"}-${dar ? "telefon" : "masaustu"}.jpg`; kok.classList.add("duragan"); kok.style.setProperty("--k", "0"); dispatchEvent(new Event("agindi")); };

  const gl = !azalt && !sorgu.has("poster") &&
    tuval.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "high-performance" });
  if (!gl) { duragan(); return; }
  kok.classList.add("canli");

  /* ---------- gölgelendiriciler ---------- */
  const VS = `
  attribute vec4 aV;                                   // x,y,z (nicemli), s (parlaklık/irilik)
  uniform vec3 uMin; uniform float uOlcek;
  uniform mat4 uM; uniform vec3 uGoz;
  uniform float uSure, uAcilis, uPx, uEnBuyuk, uSon, uUcus, uOran, uImlecG, uParlak, uOdak, uDon, uKatman, uKap, uTel, uHale, uEk;
  uniform vec2 uImlec; uniform vec4 uKutu[3];
  varying float vA; varying float vYum;
  // disk verisi x-z düzleminde (y kalınlık); sahneye 57° eğik, ekranda 21° dönük konur
  const mat3 EG = mat3(0.934, 0.358, 0.0,  -0.301, 0.783, 0.545,  0.195, -0.509, 0.839);
  float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719)))*43758.5453); }
  float gurultu(vec3 p){ return 0.5 + 0.25*(sin(p.x*4.1 + sin(p.y*3.3)) + sin(p.y*3.7 + p.z*4.3 + sin(p.x*2.9))); }
  void main(){
    vec3 ham = uMin + aV.xyz*uOlcek;
    float s = aV.w/65535.0, t0 = h(ham), r = length(ham);
    vec3 p = ham; float gorun = 1.0, parlak = 0.0, boyK = 0.0, derin = 1.0;
    if (uKatman < 0.5) {                               // A: sarmal galaksi
      float e = clamp(uAcilis/1.3, 0.0, 1.0); e = e*e*(3.0 - 2.0*e);
      // kendi düzleminde sarılarak açılır: hiçbir an top olmaz
      float a = uDon + (1.0 - e)*(1.4 + 1.8*min(r, 1.25)), c = cos(a), sn = sin(a);
      p = EG*(vec3(ham.x*c - ham.z*sn, ham.y*(0.3 + 0.7*e), ham.x*sn + ham.z*c)*e*1.5);
      gorun = step(0.001, e)*(0.015 + 0.985*e*e*e);
      float dugum = smoothstep(0.42, 0.95, s);
      boyK = 0.95 + 1.0*s + 4.2*dugum*dugum;
      float cekirdek = 1.0 - smoothstep(0.03, 0.34, r);
      parlak = (1.15 + 2.0*s*s + 0.6*dugum)*(1.0 - cekirdek*(0.3 + 0.5*uUcus));
      parlak *= mix(1.0, 0.3 + 1.4*step(t0, 0.3), uUcus);   // uçuşta karıncalanma yerine seyrek, seçilir yıldız
      boyK *= mix(1.0, 1.0 + 0.9*step(t0, 0.3), uUcus);
    } else if (uKatman < 1.5) {                        // B: kenarı görünmeyen ağ (yerinde, parça parça belirir)
      p = ham*1.9 + (vec3(h(ham.yzx), h(ham.zxy), h(ham.xzy)) - 0.5)*(0.025 + 0.06*t0*t0);
      float sira = gurultu(ham*2.2);
      gorun = smoothstep(0.0, 0.7, uAcilis - sira*1.25 - t0*0.25);
      float dugum = smoothstep(0.62, 0.98, s);
      boyK = 1.15 + 1.2*s + 2.4*dugum*dugum;
      parlak = (0.95 + 0.9*s*s + 0.2*dugum)*mix(1.0, 1.9 + 1.4*uTel, uUcus);
    } else {                                           // uzaktaki küçük galaksiler (arka-*.bin), eğilmez
      gorun = smoothstep(0.7, 2.4, uAcilis);
      boyK = 1.1 + 2.6*s; parlak = 0.55 + 1.2*s;
    }
    p += 0.0025*vec3(sin(uSure*0.31 + t0*40.0), cos(uSure*0.27 + t0*71.0), sin(uSure*0.23 + t0*23.0));
    if (uEk > 0.0) p += 0.07*(vec3(h(ham.zyx + uEk), h(ham.yxz + uEk), h(ham.xyz*1.7 + uEk)) - 0.5);   // telefonda uçuşta iplikler sıklaşsın
    gl_Position = uM*vec4(p, 1.0);
    float z = gl_Position.w;
    float uzak = distance(p, uGoz);
    float boy = uPx*boyK*mix(1.0, uOdak/max(z, 0.25), 0.8);
    if (uKatman > 0.5 && uKatman < 1.5) { float fz = (z - uOdak)/1.3; derin = mix(exp(-fz*fz)*1.15 + 0.05, mix(1.35, 0.15 + 0.4*uTel, smoothstep(0.6, 2.6, uzak)), uUcus); }
    else if (uKatman < 0.5) derin = mix(1.0, smoothstep(0.08, 0.75, uzak)*mix(1.0, 0.35, smoothstep(0.9, 2.6, uzak)), uUcus);
    else derin = mix(1.0, 0.35, smoothstep(3.0, 9.0, uzak));
    vec2 ek = gl_Position.xy/max(z, 0.0001);
    float d = length((ek - uImlec)*vec2(uOran, 1.0));
    float imlec = exp(-d*d*16.0)*uImlecG*(0.25 + s);
    float metin = 1.0;                                 // yazı, menü ve logo dikdörtgenlerinde kısılır
    for (int i = 0; i < 3; i++) {
      vec4 k = uKutu[i];
      vec2 q = max(vec2(k.x, k.y) - ek, 0.0) + max(ek - vec2(k.z, k.w), 0.0);
      metin = min(metin, mix(0.12, 1.0, smoothstep(-0.12, 0.44, length(q*vec2(uOran, 1.0)))));
    }
    gl_PointSize = clamp(boy*(1.0 + imlec*0.25)*(0.6 + 0.4*metin), 1.0, mix(uEnBuyuk, uKap, uUcus));
    vYum = max(smoothstep(3.0, 14.0, boy), uUcus*(1.0 - smoothstep(0.25, 0.8, uzak)));
    float alt = mix(1.0, mix(0.55, 1.0, smoothstep(-0.78, -0.3, ek.y)), 1.0 - uUcus)
              *mix(1.0, uKatman < 0.5 ? 0.8 : 0.45, smoothstep(0.82, 0.97, ek.y));
    vA = uParlak*(parlak + imlec*0.7)*derin*smoothstep(0.02, 0.35, z)*min(1.0, 16.0/max(boy, 16.0))*min(boy, 1.0)
         *metin*alt*gorun*(1.0 - uSon)*(0.92 + 0.08*sin(uSure*0.7 + t0*60.0));
    if (uHale > 0.0) {                                 // uçuşta yumuşak ışık: seyrek, geniş ve çok soluk ikinci geçiş
      gl_PointSize = min(uEnBuyuk, uKap*mix(13.0, 30.0, uTel)*clamp(1.0/max(z, 0.35), 0.45, 1.6));
      vYum = 1.0;
      vA = uHale*derin*smoothstep(0.1, 0.6, z)*gorun*(1.0 - uSon)*(0.4 + 1.2*s*s);
    }
  }`;
  const FS = `precision mediump float; varying float vA; varying float vYum;
  void main(){
    float d = length(gl_PointCoord - 0.5)*2.0;
    float y = max(0.0, 1.0 - d); y *= y;
    gl_FragColor = vec4(vec3(mix(smoothstep(1.0, 0.25, d), y*0.75, vYum)*vA*0.5), 1.0);
  }`;
  // Tek parlak nokta (açılıştaki tohum ve uçuşun vardığı yer)
  const NV = `uniform mat4 uM; uniform vec3 uYer; uniform float uBoy;
  void main(){ gl_Position = uM*vec4(uYer, 1.0); gl_PointSize = uBoy; }`;
  const NF = `precision mediump float; uniform float uGuc;
  void main(){
    float d = length(gl_PointCoord - 0.5)*2.0;
    float cekirdek = smoothstep(0.16, 0.05, d), hale = pow(max(0.0, 1.0 - d), 3.2);
    gl_FragColor = vec4(vec3((cekirdek + hale*0.55)*uGuc*0.5), 1.0);
  }`;
  const QV = `attribute vec2 aK; varying vec2 vU; void main(){ vU = aK*0.5+0.5; gl_Position = vec4(aK,0.0,1.0); }`;
  const ESIK = `precision mediump float; varying vec2 vU; uniform sampler2D uT; uniform vec2 uA; uniform float uE;
  void main(){
    vec3 c = (texture2D(uT,vU+uA*vec2(-1.0,-1.0)).rgb + texture2D(uT,vU+uA*vec2(1.0,-1.0)).rgb
            + texture2D(uT,vU+uA*vec2(-1.0,1.0)).rgb + texture2D(uT,vU+uA*vec2(1.0,1.0)).rgb)*0.25;
    gl_FragColor = vec4(max(c - uE, 0.0), 1.0);
  }`;
  const BULANIK = `precision mediump float; varying vec2 vU; uniform sampler2D uT; uniform vec2 uA;
  void main(){
    vec3 c = texture2D(uT,vU).rgb*0.227;
    c += (texture2D(uT,vU+uA*1.385).rgb + texture2D(uT,vU-uA*1.385).rgb)*0.316;
    c += (texture2D(uT,vU+uA*3.231).rgb + texture2D(uT,vU-uA*3.231).rgb)*0.070;
    gl_FragColor = vec4(c,1.0);
  }`;
  const BIRLESTIR = `precision mediump float; varying vec2 vU; uniform sampler2D uS, uB1, uB2;
  void main(){
    float c = texture2D(uS,vU).r*2.0 + texture2D(uB1,vU).r*0.9 + texture2D(uB2,vU).r*1.05;
    c = pow(1.0 - exp(-c*1.2), 1.14);                   // boşluklar gerçekten siyah
    if (c > 0.55) c = 0.55 + 0.36*(1.0 - exp(-(c - 0.55)/0.55));   // tepe yumuşak: çekirdekte doku kalır
    gl_FragColor = vec4(vec3(c), 1.0);
  }`;

  const derle = (tur, k) => { const s = gl.createShader(tur); gl.shaderSource(s, k); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const programla = (v, f, ad) => {
    const p = gl.createProgram();
    gl.attachShader(p, derle(gl.VERTEX_SHADER, v)); gl.attachShader(p, derle(gl.FRAGMENT_SHADER, f));
    if (ad) gl.bindAttribLocation(p, 0, ad);
    gl.linkProgram(p);
    const u = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const a = gl.getActiveUniform(p, i).name; u[a.replace("[0]", "")] = gl.getUniformLocation(p, a); }
    return { p, u };
  };
  let nokta, isik, esik, bulanik, birlestir;
  try {
    nokta = programla(VS, FS, "aV"); isik = programla(NV, NF); esik = programla(QV, ESIK, "aK");
    bulanik = programla(QV, BULANIK, "aK"); birlestir = programla(QV, BIRLESTIR, "aK");
  } catch (h) { console.error(h); duragan(); return; }

  const dortgen = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, dortgen); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  /* ---------- hedef tamponlar ---------- */
  const hedefYap = (g, y) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, g, y, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return { t, f, g, y };
  };
  let H = null, G = 1, Y = 1, dpr = 1;
  const boyutla = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5); G = tuval.clientWidth || innerWidth; Y = tuval.clientHeight || innerHeight;
    tuval.width = Math.round(G * dpr); tuval.height = Math.round(Y * dpr);
    if (H) Object.values(H).forEach((x) => { gl.deleteTexture(x.t); gl.deleteFramebuffer(x.f); });
    const k = (b) => [Math.max(1, Math.round(tuval.width / b)), Math.max(1, Math.round(tuval.height / b))];
    H = { sahne: hedefYap(tuval.width, tuval.height), a: hedefYap(...k(4)), a2: hedefYap(...k(4)), b: hedefYap(...k(12)), b2: hedefYap(...k(12)) };
  };
  boyutla(); addEventListener("resize", boyutla);
  const hedefe = (x) => { gl.bindFramebuffer(gl.FRAMEBUFFER, x ? x.f : null); gl.viewport(0, 0, x ? x.g : tuval.width, x ? x.y : tuval.height); };
  const doku = (b, x) => { gl.activeTexture(gl.TEXTURE0 + b); gl.bindTexture(gl.TEXTURE_2D, x.t); };
  const ciz3 = (x) => { hedefe(x); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const bulaniklastir = (x, gecici, adim) => {
    gl.useProgram(bulanik.p); gl.uniform1i(bulanik.u.uT, 0);
    doku(0, x); gl.uniform2f(bulanik.u.uA, adim / x.g, 0); ciz3(gecici);
    doku(0, gecici); gl.uniform2f(bulanik.u.uA, 0, adim / x.y); ciz3(x);
  };

  /* ---------- veri ---------- */
  // Noktalar dosyada karışık sırada: inen her parça ağın tamamından seyrek bir örnektir. Bu yüzden ağ, dosyanın
  // tamamı beklenmeden ilk parçayla belirir ve indikçe sıklaşır. Aşağıdaki sayılar veri/meta.json ve veri/galaksi/meta.json'dan.
  let veri = null;   // { katmanlar: [{tampon,n,cizilen,toplam,min,olcek,tur}], yol, hedef }
  const AG = { min: [-1.18306,-1.20983,-1.17816], olcek: 3.678905320276526e-05, toplam: dar ? 80000 : 240000, yol: [[0.0,-0.0,-0.0],[0.03267,0.03369,-0.00952],[0.02894,-0.01939,-0.10651],[-0.00798,-0.10762,-0.30883],[-0.12566,-0.13152,-0.53137],[-0.20432,-0.10174,-0.64359],[-0.18405,-0.07212,-0.6451],[-0.19331,-0.10212,-0.72305]], hedef: [-0.19331,-0.10212,-0.72305] };
  const ARKA = { min: [-10.00832,-6.49793,-8.99733], olcek: 0.00030273169317583204, toplam: dar ? 11207 : 22415 };
  const bekle = (ms) => new Promise((c) => setTimeout(c, ms));
  const katmanYap = (m, tur) => {
    const tampon = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tampon); gl.bufferData(gl.ARRAY_BUFFER, m.toplam * 8, gl.STATIC_DRAW);
    return { tampon, n: 0, cizilen: 0, toplam: m.toplam, min: m.min, olcek: m.olcek, tur };
  };
  async function akit(adres, d, geldi) {                 // indikçe tampona yazar; 12 sn hiç veri gelmezse keser
    const kes = new AbortController(); let saat = 0;
    const kur = () => { clearTimeout(saat); saat = setTimeout(() => kes.abort(), 12000); };
    try {
      kur();
      const y = await fetch(adres, { signal: kes.signal }); if (!y.ok) throw new Error(`${y.status} ${adres}`);
      const hepsi = new Uint8Array(d.toplam * 8); let alinan = 0, yazilan = 0;
      const ekle = (parca) => {
        const p = parca.subarray(0, hepsi.length - alinan); hepsi.set(p, alinan); alinan += p.length;
        const son = alinan - (alinan % 8); if (son <= yazilan) return;
        gl.bindBuffer(gl.ARRAY_BUFFER, d.tampon); gl.bufferSubData(gl.ARRAY_BUFFER, yazilan, hepsi.subarray(yazilan, son)); yazilan = son;
        d.n = Math.max(d.n, son / 8); if (geldi) geldi();
      };
      if (y.body && y.body.getReader) { const o = y.body.getReader(); for (;;) { const { done, value } = await o.read(); if (done) break; kur(); ekle(value); } }
      else ekle(new Uint8Array(await y.arrayBuffer()));
      if (alinan < hepsi.length) throw new Error("eksik veri: " + adres);
    } finally { clearTimeout(saat); }
  }
  async function indir(adres, d, geldi) {                // bağlantı koparsa üç kez dener
    for (let i = 0; ; i++) { try { return await akit(adres, d, geldi); } catch (h) { if (i >= 2) throw h; await bekle(800 * (i + 1)); } }
  }

  /* ---------- kamera ---------- */
  const fark = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const birim = (a) => { const m = Math.hypot(...a) || 1; return [a[0] / m, a[1] / m, a[2] / m]; };
  const carpraz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nokta3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const kar = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const yumusa = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function spline(P, u) {                                // Catmull-Rom, u: 0..1
    const n = P.length - 1, i = Math.min(n - 1, Math.floor(u * n)), t = u * n - i, t2 = t * t, t3 = t2 * t;
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n, i + 2)];
    return [0, 1, 2].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3));
  }
  // Uçuş yolu: spline önce yumuşatılır, sonra eşit aralıkla bölünür. Böylece kamera sabit hızla gider, keskin dönüş yapmaz.
  function esitYol(P) {
    const N = 160, esit = (A) => {
      const s = [0]; for (let i = 1; i < A.length; i++) s.push(s[i - 1] + Math.hypot(...fark(A[i], A[i - 1])));
      const c = []; let j = 0;
      for (let i = 0; i <= N; i++) { const h = (s[s.length - 1] * i) / N; while (j < A.length - 2 && s[j + 1] < h) j++; c.push(kar(A[j], A[j + 1], Math.min(1, (h - s[j]) / (s[j + 1] - s[j] || 1)))); }
      return c;
    };
    let E = esit(Array.from({ length: 601 }, (_, i) => spline(P, i / 600)));
    for (let tur = 0; tur < 3; tur++) {
      const c = [[0, 0, 0]]; for (const p of E) { const o = c[c.length - 1]; c.push([o[0] + p[0], o[1] + p[1], o[2] + p[2]]); }
      E = E.map((p, i) => { const w = Math.min(18, i, N - i); return w ? [0, 1, 2].map((q) => (c[i + w + 1][q] - c[i - w][q]) / (2 * w + 1)) : p; });
    }
    return esit(E);
  }
  const seyir = (x) => { const a = 0.08, b = 0.18, v = 1 / (1 - (a + b) / 2); return x < a ? (v * x * x) / (2 * a) : x > 1 - b ? 1 - (v * (1 - x) ** 2) / (2 * b) : v * (x - a / 2); };   // çabuk kalkış, yumuşak varış, arası sabit hız
  const bakis = (goz, hedef, f, oran, kx, ky) => {               // izdüşüm * görüş
    const z = birim(fark(goz, hedef)), x = birim(carpraz([0, 1, 0], z)), y = carpraz(z, x);
    const g = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -nokta3(x, goz), -nokta3(y, goz), -nokta3(z, goz), 1];
    const n = 0.02, uz = 40, p = [f / oran, 0, 0, 0, 0, f, 0, 0, 0, 0, (uz + n) / (n - uz), -1, 0, 0, (2 * uz * n) / (n - uz), 0];
    p[8] = -kx; p[9] = -ky;                              // mercek kaydırma: merkez ekranın sağ üstüne
    const m = new Array(16).fill(0);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) m[j * 4 + i] += p[k * 4 + i] * g[j * 4 + k];
    return m;
  };

  /* ---------- imleç ---------- */
  const hedefImlec = { x: 0, y: 0, g: 0 }, imlec = { x: 0, y: 0, g: 0 };
  addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; hedefImlec.x = (e.clientX / G) * 2 - 1; hedefImlec.y = 1 - (e.clientY / Y) * 2; hedefImlec.g = 1; }, { passive: true });
  document.addEventListener("pointerleave", () => (hedefImlec.g = 0));

  /* ---------- döngü ---------- */
  const olcum = (window.__sahne = { kareler: [], uzun: [], nokta: 0, hazir: false, gecici: false });
  let kare = 0, once = 0, kHiz = 0, yolE = null, yolD = NaN, ilkKare = true, sure = 0, acilisT = 0, k = 0, donus = 0, salSaat = 0, kutular = new Float32Array(12), kutuSayac = 0;
  const sabit = sorgu.has("sure") ? Number(sorgu.get("sure")) : null;      // poster ve inceleme: sahne saati sabit

  function ciz(simdi) {
    kare = requestAnimationFrame(ciz);
    if (yol && yol.getBoundingClientRect().bottom < 0) { once = 0; ilkKare = false; kHiz = 0; if (k !== 1) { k = 1; kok.style.setProperty("--k", "1"); dispatchEvent(new Event("ucus")); } return; }              // ilk ekran görünmüyorsa çizme
    const dt = once ? Math.min(0.1, (simdi - once) / 1000) : 0.016;
    if (once && olcum.kareler.length < 5000) { olcum.kareler.push(simdi - once); if (simdi - once > 40) olcum.uzun.push([Math.round(simdi), Math.round(simdi - once)]); }
    once = simdi; sure += dt;
    if (veri) acilisT += dt;
    const T = sabit ?? sure, A = sabit ?? acilisT;

    const r = yol ? yol.getBoundingClientRect() : { top: 0, height: Y };
    const q = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - Y)) / 0.89);   // sonda pay: beyaz tam dolsun
    const ham = q < 0.171 ? (q / 0.171) * 0.25 : q < 0.649 ? 0.25 + ((q - 0.171) / 0.478) * 0.49 : 0.74 + ((q - 0.649) / 0.351) * 0.26;   // başlangıç çabuk, beyaza açılış yavaş
    // Kaydırma ne kadar hızlı olursa olsun uçuş kendi hızını aşmaz (baş döndürmesin). Ziyaretçi bölümü geçtiyse hemen tamamlanır.
    if (ilkKare) { k = ham; ilkKare = false; }
    const gecti = r.top + r.height < Y - 2, enHizli = gecti ? 3 : 0.4 + 0.22 * (1 - yumusa(0.14, 0.32, k)) - 0.14 * yumusa(0.68, 0.8, k);
    kHiz += (Math.max(-enHizli, Math.min(enHizli, (ham - k) * (gecti ? 9 : 5))) - kHiz) * Math.min(1, dt * (gecti ? 30 : 20));
    k = Math.min(1, Math.max(0, k + kHiz * dt)); if (Math.abs(ham - k) < 0.0006) k = ham;
    const yazi = k.toFixed(4); if (yazi !== kok.style.getPropertyValue("--k")) { kok.style.setProperty("--k", yazi); dispatchEvent(new Event("ucus")); }

    if (kutuSayac-- <= 0 && window.yaziKutusu) {
      kutuSayac = 20; kutular.fill(-9);
      window.yaziKutusu().slice(0, 3).forEach((q, i) => kutular.set([(q.x / G) * 2 - 1, 1 - ((q.y + q.h) / Y) * 2, ((q.x + q.w) / G) * 2 - 1, 1 - (q.y / Y) * 2], i * 4));
    } else if (!window.yaziKutusu) kutular.fill(-9);

    const yum = Math.min(1, dt * 3);
    imlec.x += (hedefImlec.x - imlec.x) * yum; imlec.y += (hedefImlec.y - imlec.y) * yum; imlec.g += (hedefImlec.g - imlec.g) * yum;

    const oran = G / Y, f = 1 / Math.tan((46 * Math.PI) / 360);
    // A: galaksi sağdan ve üstten taşar, sol alt yazıya boş. B: ağ dört yandan taşar.
    const D0 = B ? (dar ? 2.6 : Math.min(2.45, 3.7 / Math.max(1.5, oran)))
                 : (dar ? 2.05 : 1.52 * Math.sqrt(Math.min(1, 1.6 / oran)));
    const duruyor = 1 - yumusa(0.005, 0.06, k);
    donus = sabit !== null ? sabit * 0.012 : donus + dt * (B ? 0.01 : 0.012) * duruyor;
    const NX = [-0.301, 0.783, 0.545], EX = [0.934, 0.358, 0], EZ = [0.195, -0.509, 0.839];   // disk eksenleri (gölgelendiriciyle aynı)
    const cd = Math.cos(donus), sd = Math.sin(donus);
    const cevir = B
      ? (p) => [p[0] * cd + p[2] * sd, p[1], -p[0] * sd + p[2] * cd]
      : (p) => { const x = (p[0] * cd - p[2] * sd) * 1.5, z = (p[0] * sd + p[2] * cd) * 1.5; return [0, 1, 2].map((i) => EX[i] * x + NX[i] * p[1] * 1.5 + EZ[i] * z); };
    const u = yumusa(0, 1, Math.min(1, k / 0.92));
    let goz = [0, 0, D0], bak = [0, 0, 0], varis = [0, 0, 0];
    if (veri) {
      varis = cevir(veri.hedef);
      // kollar arasından (diskin biraz üstünden) ya da ipliğin yanından geçer
      const Z = veri.yol.filter((p) => Math.hypot(...fark(p, veri.hedef)) > 0.24).map((p, i) => {
        const q = cevir(p), ek = B ? [0.09, 0.055, 0] : NX.map((v) => v * (0.85 - i * 0.1)); return [q[0] + ek[0], q[1] + ek[1], q[2] + ek[2]]; });
      const yon = B ? (Z.length ? birim(fark(Z[Z.length - 1], varis)) : [0, 0, 1]) : birim([NX[0], NX[1], NX[2] + 0.6]);
      const P = [[0, 0, D0], ...Z, [0, 1, 2].map((i) => varis[i] + yon[i] * (B ? 0.3 : 0.62))];
      if (B) {
        if (!yolE || Math.abs(yolD - donus) > 1e-5) { yolE = esitYol(P); yolD = donus; }
        const x = Math.min(1, k / 0.92), h = seyir(x) * (yolE.length - 1), i = Math.min(yolE.length - 2, Math.floor(h));
        goz = kar(yolE[i], yolE[i + 1], h - i); bak = kar([0, 0, 0], varis, yumusa(0, 0.8, x));   // tek, yavaş bir dönüşle varış ışığına bakar
      } else {
        goz = spline(P, u);
        const ileri = u < 0.86 ? spline(P, u + 0.14) : varis;
        bak = kar(kar([0, 0, 0], ileri, yumusa(0.02, 0.3, u) * 0.35), varis, yumusa(0.55, 0.85, u));
      }
    }
    const egim = 1 - yumusa(0.55, 0.85, k);
    const gx = [goz[0] + imlec.x * imlec.g * 0.14 * egim, goz[1] + imlec.y * imlec.g * 0.09 * egim, goz[2]];
    const kay = 1 - yumusa(0, 0.45, k);
    const M0 = bakis(gx, bak, f, oran, B ? 0 : (dar ? 0.34 : 0.36) * kay, B ? 0 : (dar ? 0.46 : 0.36) * kay);
    // B'de ağ dünya dikeyinde döner; A'da dönüş gölgelendiricide (yalnız disk döner)
    const R = B ? [cd, 0, -sd, 0, 0, 1, 0, 0, sd, 0, cd, 0, 0, 0, 0, 1] : [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    const M = new Array(16).fill(0);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let q = 0; q < 4; q++) M[j * 4 + i] += M0[q * 4 + i] * R[j * 4 + q];
    const gozAg = B ? [gx[0] * cd - gx[2] * sd, gx[1], gx[0] * sd + gx[2] * cd] : gx;

    const son = B ? yumusa(0.8, 0.96, k) : yumusa(0.74, 0.93, k);
    const genis = Math.max(1, Math.sqrt(G / 1600));          // çok geniş ekranda nokta biraz irileşir
    const px = dpr * Math.sqrt(Math.min(1.7, Math.max(0.75, Y / 900))) * genis;

    hedefe(H.sahne); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    if (veri) {
      gl.useProgram(nokta.p); const U = nokta.u, ucusta = yumusa(0.1, 0.5, k);
      gl.uniformMatrix4fv(U.uM, false, M); gl.uniform3fv(U.uGoz, gozAg);
      gl.uniform1f(U.uSure, T); gl.uniform1f(U.uAcilis, azalt ? 4 : Math.max(0, A - 0.4) * (B ? 0.95 : 0.66));
      gl.uniform1f(U.uPx, (dar ? 1.3 + (B ? 0.9 : 0.35) * ucusta : 1.3 + 0.3 * ucusta) * px); gl.uniform1f(U.uEnBuyuk, 30 * dpr);
      gl.uniform1f(U.uSon, son); gl.uniform1f(U.uUcus, yumusa(0, 0.2, k)); gl.uniform1f(U.uOran, oran);
      gl.uniform2f(U.uImlec, imlec.x, imlec.y); gl.uniform1f(U.uImlecG, imlec.g);
      gl.uniform1f(U.uOdak, D0); gl.uniform1f(U.uKap, (dar ? 2.3 : 2.7) * px); gl.uniform1f(U.uTel, dar ? 1 : 0); gl.uniform1f(U.uDon, donus);
      const parlaklik = 0.55 * genis * (dar ? 1.2 + (B ? 0.4 : 0) * ucusta : 1);
      gl.uniform4fv(U.uKutu, kutular);
      gl.enableVertexAttribArray(0);
      for (const d of veri.katmanlar) {
        d.cizilen = !d.cizilen ? d.n * 0.5 : d.cizilen + (d.n - d.cizilen) * Math.min(1, dt * 2.5); if (d.n - d.cizilen < 1) d.cizilen = d.n;   // yeni parça birden değil, süzülerek katılır
        const adet = Math.floor(d.cizilen); if (!adet) continue;
        gl.uniform1f(U.uParlak, parlaklik * Math.min(2.2, Math.sqrt(d.toplam / adet)));   // nokta azken ışığı koru
        gl.bindBuffer(gl.ARRAY_BUFFER, d.tampon); gl.vertexAttribPointer(0, 4, gl.UNSIGNED_SHORT, false, 0, 0);
        gl.uniform3fv(U.uMin, d.min); gl.uniform1f(U.uOlcek, d.olcek); gl.uniform1f(U.uKatman, d.tur);
        gl.drawArrays(gl.POINTS, 0, adet);
        const hale = yumusa(0.04, 0.3, k);
        if (d.tur === 1 && dar && hale > 0) { for (const e of [1, 2, 3, 4, 5]) { gl.uniform1f(U.uEk, e); gl.drawArrays(gl.POINTS, 0, Math.ceil(adet * hale)); } gl.uniform1f(U.uEk, 0); }
        if (d.tur === 1 && hale > 0) { gl.uniform1f(U.uHale, (dar ? 0.085 * ISIK : 0.17) * hale); gl.drawArrays(gl.POINTS, 0, Math.ceil(adet * (dar ? 0.16 : 0.07))); gl.uniform1f(U.uHale, 0); }
      }
      gl.disableVertexAttribArray(0);
    }
    // tek nokta: açılışın tohumu (merkez) ya da uçuşun vardığı yer
    gl.useProgram(isik.p);
    const tohum = veri ? 1 - yumusa(0.55, B ? 1.3 : 1.7, A) : 1;
    if (tohum > 0.001) {
      gl.uniformMatrix4fv(isik.u.uM, false, M); gl.uniform3f(isik.u.uYer, 0, 0, 0);
      gl.uniform1f(isik.u.uBoy, (46 + 5 * Math.sin(T * 2.2)) * dpr); gl.uniform1f(isik.u.uGuc, tohum * yumusa(0, 0.25, sure) * 1.7);
      gl.drawArrays(gl.POINTS, 0, 1);
    }
    const vardi = yumusa(0.35, 0.9, k);
    if (veri && vardi > 0.001) {
      gl.uniformMatrix4fv(isik.u.uM, false, M); gl.uniform3fv(isik.u.uYer, B ? veri.hedef : [0, 0, 0]);
      gl.uniform1f(isik.u.uBoy, (14 + 66 * vardi) * px * (1 + 0.04 * Math.sin(T * 1.6))); gl.uniform1f(isik.u.uGuc, vardi * 1.8);
      gl.drawArrays(gl.POINTS, 0, 1);
    }

    gl.disable(gl.BLEND);
    gl.bindBuffer(gl.ARRAY_BUFFER, dortgen); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(esik.p); gl.uniform1i(esik.u.uT, 0);
    doku(0, H.sahne); gl.uniform2f(esik.u.uA, 1 / H.sahne.g, 1 / H.sahne.y); gl.uniform1f(esik.u.uE, 0.04 * (1 - 0.8 * yumusa(0.02, 0.25, k))); ciz3(H.a);
    bulaniklastir(H.a, H.a2, 1);
    gl.useProgram(esik.p); doku(0, H.a); gl.uniform2f(esik.u.uA, 1 / H.a.g, 1 / H.a.y); gl.uniform1f(esik.u.uE, 0); ciz3(H.b);
    bulaniklastir(H.b, H.b2, 1); bulaniklastir(H.b, H.b2, 2);
    gl.useProgram(birlestir.p);
    gl.uniform1i(birlestir.u.uS, 0); gl.uniform1i(birlestir.u.uB1, 1); gl.uniform1i(birlestir.u.uB2, 2);
    doku(0, H.sahne); doku(1, H.a); doku(2, H.b); ciz3(null);
    gl.activeTexture(gl.TEXTURE0);
  }

  const calistir = () => {
    if (!document.hidden && !kare) { once = 0; kare = requestAnimationFrame(ciz); }
    else if (document.hidden && kare) { cancelAnimationFrame(kare); kare = 0; }
  };
  document.addEventListener("visibilitychange", calistir);
  tuval.addEventListener("webglcontextlost", (e) => { e.preventDefault(); cancelAnimationFrame(kare); duragan(); });
  calistir();                                            // veri gelmeden tek nokta görünür
  const ekAd = dar ? "telefon" : "masaustu", ag = katmanYap(AG, 1), arka = katmanYap(ARKA, 2);
  const esikN = ag.toplam * (dar ? 0.15 : 0.08);          // ağın belirmesi için yeten ilk parça (100-150 KB)
  const basla = () => {
    if (veri || ag.n < esikN) return;
    olcum.veriAni = Math.round(performance.now());
    veri = { katmanlar: [ag, arka], yol: AG.yol.map((p) => p.map((v) => v * 1.9)), hedef: AG.hedef.map((v) => v * 1.9) }; olcum.hazir = true;
  };
  indir(`/veri/noktalar-${ekAd}.bin`, ag, basla)
    .then(() => { olcum.tamAni = Math.round(performance.now()); return indir(`/veri/galaksi/arka-${ekAd}.bin`, arka); })
    .then(() => { olcum.nokta = ag.n + arka.n; olcum.tam = true; })
    .catch((h) => { console.error(h); if (!veri) duragan(); })
    .finally(() => dispatchEvent(new Event("agindi")));    // sıra aşağıdaki görsellerde (site.js); ağ belirdiyse eldeki noktalarla sürer
})();
