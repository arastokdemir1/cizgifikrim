// Vitrin sadeleşmesi (2026-12-06, Frontend-2): ana, ürünler, iletişim ve hakkımızda paylaşım görselleri. generate-share-images.mjs ile aynı görsel dil (koyu zemin, yalnız yazı, rakam yok).
import fs from 'node:fs/promises';
import sharp from 'sharp';
const out = 'src/assets/img/og';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
const F = 'font-family="Helvetica,Arial,sans-serif"';
const sayfalar = {
  'tr-home': { etiket: '', baslik: ['Kendi ürünlerini geliştiren', 'küçük bir teknoloji stüdyosu.'], alt: 'Vesira · PolishReel · CarLog' },
  'tr-products': { etiket: '', baslik: ['Ürünlerimiz'], alt: 'Vesira · PolishReel · CarLog' },
  'tr-contact': { etiket: '', baslik: ['Birlikte çalışalım.'], alt: 'hello@cizgifikrim.net' },
  'tr-about': { etiket: '', baslik: ['Hakkımızda'], alt: 'Kendi ürünlerini geliştiren küçük bir teknoloji stüdyosu.' },
};
for (const [ad, s] of Object.entries(sayfalar)) {
  const satirlar = s.baslik.map((r, i) => `<text x="58" y="${230 + i * 76}" ${F} font-size="62" font-weight="400" letter-spacing="-2" fill="#f4f5ef">${esc(r)}</text>`).join('');
  const altY = 230 + (s.baslik.length - 1) * 76 + 70;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#101010"/><text x="58" y="90" ${F} font-size="32" font-weight="700" fill="#f4f5ef">CizgiFikrim</text>${satirlar}<text x="60" y="${altY}" ${F} font-size="28" fill="#b0b2aa">${esc(s.alt)}</text><text x="60" y="570" ${F} font-size="20" fill="#b0b2aa">cizgifikrim.net · TR</text></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`${out}/${ad}.png`);
}
console.log(`Vitrin paylaşım görselleri: ${Object.keys(sayfalar).length} üretildi.`);
