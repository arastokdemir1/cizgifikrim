// Blog yazıları: her .md dosyası tek yazı. Koleksiyon adı: blogyazi (yapılandırma dosyasına dokunmadan).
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
    tarihRFC: (d) => d.page.date.toUTCString(),
  },
};
