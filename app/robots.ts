import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://warisanq.web.id';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/kalkulator-waris/hasil'], // do not index dynamic result page
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
