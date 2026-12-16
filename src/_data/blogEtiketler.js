// Blog etiketleri: yalnız EN AZ BİR yazısı olan etiketler döner (boş etiket sayfası üretilmez).
// Yazı dosyalarının front matter'ından okunur; koleksiyon verisi pagination için kullanılamadığı için.
import fs from 'node:fs';
import path from 'node:path';

const slug = (s) => s.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function () {
  const dizin = path.join('src', 'blog', 'yazilar');
  const sayac = new Map();
  for (const f of fs.readdirSync(dizin).filter((x) => x.endsWith('.md'))) {
    const m = fs.readFileSync(path.join(dizin, f), 'utf8').match(/^etiket:\s*(.+)$/m);
    if (m) { const ad = m[1].trim().replace(/^["']|["']$/g, ''); sayac.set(ad, (sayac.get(ad) || 0) + 1); }
  }
  return [...sayac].map(([ad, adet]) => ({ ad, adet, slug: slug(ad), url: `/blog/etiket/${slug(ad)}/` })).sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));
}
