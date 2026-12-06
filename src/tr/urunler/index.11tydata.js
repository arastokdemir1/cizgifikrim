// /tr/urunler/ katalog verisi (Frontend-2): tüm projeler tek düzende, tek liste. Kaynak: src/_data/projeler.json.
const SLUG_SIRA = ['vesira', 'polishreel', 'carlog'];
const liste = (d) => (Array.isArray(d) ? d : []).filter((x) => x && x.slug && x.ad);
// Kart görselinin nasıl gösterileceği: App Store mağaza görseli çerçevesiz (tanitim), gerçek uygulama ekranı telefon çerçevesinde, diğeri fotoğraf, yoksa levha.
function kartTur(p, boyut) {
  if (!p.kart_gorsel) return 'plaka';
  const o = (boyut || {})[p.kart_gorsel];
  const telefonBoyu = o ? o[0] / o[1] < 0.6 : false; // yalnız ekran oranındaki görsel telefon/tanıtım olabilir
  const turler = (p.bolumler || []).map((b) => b.tur);
  const ayni = (p.bolumler || []).find((b) => b.gorsel === p.kart_gorsel || b.sonra === p.kart_gorsel);
  if (ayni) return ayni.tur === 'oncesonra' ? 'foto' : ayni.tur;
  if (!telefonBoyu) return 'foto';
  if (turler.includes('tanitim')) return 'tanitim';
  if (turler.includes('telefon')) return 'telefon';
  return 'foto';
}
export default {
  eleventyComputed: {
    katalog: (d) => {
      // Vitrin sadeleşti (2026-12-06): tek liste, sabit sıra (Vesira, PolishReel, CarLog), durum satırda gösterilir; durum grupları yok.
      const l = liste(d.projeler).map((p) => ({ ...p, kartTur: kartTur(p, d.gorselBoyut) }));
      const sirada = (p) => { const i = SLUG_SIRA.indexOf(p.slug); return i < 0 ? SLUG_SIRA.length : i; };
      return { gruplar: [{ ad: '', projeler: [...l].sort((a, b) => sirada(a) - sirada(b)), durumGoster: true }] };
    },
  },
};
