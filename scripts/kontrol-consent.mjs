// İletişim formu yalnız /contact/ ve /tr/iletisim/ sayfalarında. Gizlilik metni formu, gönderilen sürümü ve veriyi taşıyan hizmetleri anlatmalı.
// Denetler: başka hiçbir sayfada <form> yok; eski form/dil betikleri yok; iletisim.js'teki sürüm ile gizlilik metnindeki sürüm aynı.
import fs from 'node:fs';
import path from 'node:path';
import { KORUNAN_KLASORLER } from '../.eleventy.js';
import { arg, dosyalar, Rapor } from './ortak.mjs';

const site = arg('site', '_site');
const r = new Rapor(`Form / yasal metin tutarlılığı (${site})`);
let say = 0;
// İstisna: /magaza-radari/ ayrı bir ürünün tanıtım sayfasıdır; kendi erken kayıt formu (Supabase radar_kayit RPC'si) ve kendi KVKK
// aydınlatma penceresi vardır. Vitrinin "form yok" kuralı ve gizlilik/koşullar metni bu sayfayı kapsamaz. Yalnız <form> serbest;
// vitrin form/dil betikleri (lead-form.js, language.js, data-lead) bu sayfada da yasak.
const FORM_ISTISNA = new Set(['magaza-radari/index.html', 'contact/index.html', 'tr/iletisim/index.html']);
for (const f of dosyalar(site).filter((x) => x.endsWith('.html'))) {
  const g = path.relative(site, f).split(path.sep).join('/');
  if (KORUNAN_KLASORLER.some((k) => g.startsWith(k + '/'))) continue;
  const h = fs.readFileSync(f, 'utf8');
  if (/http-equiv="refresh"/.test(h)) continue;
  say++;
  if (/<form[\s>]/.test(h) && !FORM_ISTISNA.has(g)) r.hata(`${g}: <form> var (form yalnız /contact/ ve /tr/iletisim/ sayfalarında olur)`);
  if (/lead-form\.js|language\.js|data-lead/.test(h)) r.hata(`${g}: form/dil betiği yükleniyor`);
}
for (const s of ['tr/gizlilik', 'tr/kosullar', 'privacy', 'terms']) {
  const f = path.join(site, s, 'index.html');
  if (!fs.existsSync(f)) { r.hata(`${f} yok`); continue; }
  const h = fs.readFileSync(f, 'utf8');
  for (const [re, ad] of [[/cf_language/, 'cf_language'], [/consent_version/, 'consent_version'], [/Dil tercihi/, 'Dil tercihi bölümü']]) if (re.test(h)) r.hata(`/${s}/: eski ifade var: ${ad}`);
}
const surum = (fs.readFileSync(path.join(site, 'iletisim.js'), 'utf8').match(/"(iletisim-\d{4}-\d{2})"/) || [])[1];
const giz = fs.readFileSync(path.join(site, 'tr/gizlilik/index.html'), 'utf8');
if (!surum || !giz.includes(surum)) r.hata(`gizlilik metni form sürümünü anlatmıyor: ${surum}`);
for (const s of ['letişim formu', 'Supabase', 'Resend', 'Gmail']) if (!giz.includes(s)) r.hata(`gizlilik metninde ${s} yok`);
const priv = fs.readFileSync(path.join(site, 'privacy/index.html'), 'utf8');
for (const s of [surum, 'ontact form', 'Supabase', 'Resend', 'Gmail', 'The Turkish text prevails']) if (!priv.includes(s)) r.hata(`/privacy/ metninde ${s} yok`);
if (!fs.readFileSync(path.join(site, 'terms/index.html'), 'utf8').includes('The Turkish text prevails')) r.hata('/terms/: "The Turkish text prevails" notu yok');
r.not(`${say} sayfa form/dil betiği için tarandı`);
r.bitir();
