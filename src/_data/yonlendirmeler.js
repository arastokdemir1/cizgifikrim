// Etkin yönlendirme listesi: redirects.json. Canlı bir sayfanın adresine düşen kural süzülür
// (yönlendirme gerçek sayfanın üstüne yazılmaz): projeler.json'daki ürün sayfaları ve hizmetler şablonu.
import fs from 'node:fs';
const oku = (ad) => JSON.parse(fs.readFileSync(new URL(ad, import.meta.url), 'utf8'));
const canli = new Set(oku('./projeler.json').map((p) => `/tr/urunler/${p.slug}/`));
if (fs.existsSync(new URL('../v5/hizmetler.njk', import.meta.url))) canli.add('/tr/hizmetler/');
export default oku('./redirects.json').redirects.filter((r) => !canli.has(r.from));
