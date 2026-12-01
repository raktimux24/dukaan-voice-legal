import type { MetadataRoute } from 'next';
import { absoluteUrl, siteUrl } from './seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // /account and /shop send noindex themselves, and a crawler must be able to fetch a page to see that.
        disallow: ['/subscription/'],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: siteUrl,
  };
}
