// Blog yazıları: her .md dosyası tek yazı. Koleksiyon adı: blogyazi (yapılandırma dosyasına dokunmadan).
import etiketler from '../../_data/blogEtiketler.js';
const SITE = 'https://cizgifikrim.net';

export default {
  layout: 'layouts/blog-yazi.njk',
  tags: ['blogyazi'],
  v5Sayfa: 'blog',
  v5Css: ['blog'],
  permalink: '/blog/{{ page.fileSlug }}/',
  eleventyComputed: {
    og: (d) => d.kapakOg || '/assets/v1/img/og/tr-home.png',
    tarihISO: (d) => d.page.date.toISOString().slice(0, 10),
    tarihYazi: (d) => new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d.page.date),
    etiketUrl: (d) => (etiketler().find((e) => e.ad === d.etiket) || {}).url || '/blog/',
    ogTur: () => 'article',
    jsonld: (d) => ({
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: d.title, description: d.description,
      datePublished: d.page.date.toISOString().slice(0, 10), inLanguage: 'tr', url: `${SITE}${d.page.url}`,
      image: `${SITE}${d.kapakOg || '/assets/v1/img/og/tr-home.png'}`,
      author: { '@type': 'Organization', name: 'CizgiFikrim', url: SITE }, publisher: { '@id': `${SITE}/#org` },
      mainEntityOfPage: `${SITE}${d.page.url}`,
    }),
    tarihRFC: (d) => d.page.date.toUTCString(),
  },
};
