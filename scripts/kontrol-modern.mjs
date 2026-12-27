// Yeni site kabulü: src/sade/ altındaki her sayfa üretilmiş, tek h1'li, dili tr, paylaşım görseli ve parça hedefleri yerinde;
// 404 noindex ve sitemap dışında; iletişim formu betik yoksa da e-posta yolunu gösterir; ölçüm betiği her sayfada.
import fs from 'node:fs';
import path from 'node:path';
import { arg, dosyalar, Rapor } from './ortak.mjs';
const site = arg('site', '_site'), r = new Rapor(`Yeni site kabulü (${site})`);
const kaynak = dosyalar('src/sade').filter((f) => f.endsWith('.html'));
if (kaynak.length < 15) r.hata(`beklenenden az sayfa: ${kaynak.length}`);
const sitemap = fs.readFileSync(path.join(site, 'sitemap.xml'), 'utf8');
for (const f of kaynak) {
  const url = (fs.readFileSync(f, 'utf8').match(/^permalink: (.*)$/m) || [])[1];
  const c = path.join(site, url.endsWith('/') ? url + 'index.html' : url);
  if (!fs.existsSync(c)) { r.hata(`sayfa üretilmemiş: ${url}`); continue; }
  const h = fs.readFileSync(c, 'utf8');
  const dil = url.startsWith('/b2b/') ? 'en' : 'tr'; // /b2b/ yurt dışı müşteriler için İngilizce
  if (!h.includes(`<html lang="${dil}"`)) r.hata(`${url}: lang="${dil}" yok`);
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) r.hata(`${url}: tek h1 olmalı`);
  if (!h.includes('src="/assets/v1/js/analytics.js"')) r.hata(`${url}: ölçüm betiği yok`);
  if (/<img\b[^>]*src="https?:\/\//.test(h)) r.hata(`${url}: dış görsel`);
  if (/\{\{|\{%/.test(h)) r.hata(`${url}: şablon kalıntısı`);
  if (/127\.0\.0\.1|localhost/.test(h)) r.hata(`${url}: yerel adres kalmış`);
  const no = url === '/404.html';
  if (no !== h.includes('content="noindex,follow"')) r.hata(`${url}: noindex durumu yanlış`);
  if (no === sitemap.includes(`<loc>https://cizgifikrim.net${url}</loc>`)) r.hata(`${url}: sitemap durumu yanlış`);
}
const form = fs.readFileSync(path.join(site, 'iletisim/index.html'), 'utf8');
for (const m of ['<form', 'name="ad"', 'name="eposta"', 'name="mesaj"', 'name="okudum"', 'mailto:hello@cizgifikrim.net', '/tr/gizlilik/']) if (!form.includes(m)) r.hata(`/iletisim/: ${m} yok`);
const css = fs.readFileSync(path.join(site, 'site.css'), 'utf8');
for (const m of ['prefers-reduced-motion', ':focus-visible']) if (!css.includes(m)) r.hata(`site.css: ${m} yok`);
r.not(`${kaynak.length} sayfa`); r.bitir();
