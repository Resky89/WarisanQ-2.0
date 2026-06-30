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
      {
        userAgent: ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended', 'Anthropic-AI'],
        allow: ['/', '/llms.txt'],
        disallow: ['/kalkulator-waris/hasil'],
      }
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
