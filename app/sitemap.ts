import type { MetadataRoute } from 'next';
import { absoluteUrl } from './seo';
import { localizedLanguageAlternates, localizedPath, locales, type PageKind } from './i18n';
import { guides } from './content/guides';

const pages: Array<{ page: PageKind; changeFrequency: 'weekly' | 'monthly'; priority: number }> = [
  { page: 'home', changeFrequency: 'weekly', priority: 1 },
  { page: 'pricing', changeFrequency: 'weekly', priority: 0.8 },
  { page: 'udhaar', changeFrequency: 'weekly', priority: 0.8 },
  { page: 'contact', changeFrequency: 'monthly', priority: 0.4 },
  { page: 'privacy', changeFrequency: 'monthly', priority: 0.3 },
  { page: 'terms', changeFrequency: 'monthly', priority: 0.3 },
];

const englishPages: Array<{ path: string; changeFrequency: 'weekly' | 'monthly'; priority: number }> = [
  { path: '/refund-policy', changeFrequency: 'monthly', priority: 0.4 },
];

// Only dates of substantive, verified content changes; omit unknown dates.
const updatedPages = new Set<PageKind>(['home', 'udhaar']);
const contentUpdated = new Date('2026-10-01T00:00:00+05:30');
const newPagesAdded = new Date('2026-12-01T00:00:00+05:30');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...guides.map((guide) => ({ url: absoluteUrl(guide.path), lastModified: new Date(`${guide.modified}T00:00:00+05:30`), changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: absoluteUrl('/guides'), lastModified: newPagesAdded, changeFrequency: 'monthly', priority: 0.6 },
    { url: absoluteUrl('/about'), lastModified: newPagesAdded, changeFrequency: 'monthly', priority: 0.5 },
    ...pages.flatMap(({ page, changeFrequency, priority }) =>
      locales.map((locale) => ({
        url: absoluteUrl(localizedPath(locale.code, page)),
        ...(updatedPages.has(page) ? { lastModified: contentUpdated } : {}),
        changeFrequency,
        priority,
        alternates: {
          languages: localizedLanguageAlternates(page, true, absoluteUrl),
        },
      })),
    ),
    ...englishPages.map(({ path, changeFrequency, priority }) => ({
      url: absoluteUrl(path),
      changeFrequency,
      priority,
    })),
  ];
}
