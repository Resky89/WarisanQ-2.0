import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://warisanq.web.id';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/kalkulator-waris/hasil'],
      },
      // Izinkan AI Search Engines agar WarisanQ bisa dikutip sebagai referensi/sumber jawaban
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'PerplexityBot',
          'Google-Extended',
          'Bingbot'
        ],
        allow: ['/'],
        disallow: ['/kalkulator-waris/hasil'],
      },
      // Blokir AI Training Scrapers murni (Common Crawl dkk) agar tidak mengeksploitasi data mentah tanpa atribusi
      {
        userAgent: [
          'CCBot',
          'cohere-ai',
          'Bytespider'
        ],
        disallow: ['/'],
      }
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
