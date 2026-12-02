import type { MetadataRoute } from 'next';
import { absoluteUrl } from './seo';
import { defaultLocale, localizedLanguageAlternates, localizedPath, locales, pathLanguageAlternates, type PageKind } from './i18n';
import { guideLanguageAlternates, guideLocaleCodes, guides } from './content/guides';
import { compareModified, comparePath, comparisons, hub as compareHub } from './content/comparisons';
import { shopHref, shopHubPath, shopLocales, shopPagesUpdated, shopSlugs, voicePagePath } from './content/shopPages/slugs';
import { pathLanguageAlternatesFor } from './i18n';
import { gstBillToolPath, gstBillToolUpdated } from './content/tools';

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

const day = (iso: string) => new Date(`${iso}T00:00:00+05:30`);
// The date of each page's last change to its visible content, taken from the commit that made it.
// Update a date only when the page's content changes, not for layout or code moves.
const contentUpdated: Partial<Record<PageKind, Date>> = {
  home: day('2026-12-01'), // title, hero heading and intro
  pricing: day('2026-11-07'), // multilingual pricing copy refresh
  udhaar: day('2026-12-02'), // longer titles, links to guides
  contact: day('2026-11-11'), // support email changed
  privacy: day('2026-11-11'), // support email changed; photo disclosure 3 Nov
  terms: day('2026-11-11'), // support email changed
};
const refundUpdated = day('2026-11-11'); // support email changed
const translationsAdded = day('2026-12-01'); // About and guides published in every language; About gained the company name

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[...guides.map((guide) => ({ path: guide.path as string, lastModified: day(guide.modified), priority: 0.7 })),
      { path: '/guides', lastModified: translationsAdded, priority: 0.6 },
      { path: '/about', lastModified: translationsAdded, priority: 0.5 },
    ].flatMap(({ path, lastModified, priority }) =>
      // A guide is listed only in the languages it is published in.
      locales.filter((locale) => !path.startsWith('/guides/') || guideLocaleCodes(path).includes(locale.code)).map((locale) => ({
        url: absoluteUrl(locale.code === defaultLocale ? path : `/${locale.code}${path}`),
        // A translation is new on the day it was published, whatever the English page's date.
        lastModified: locale.code === defaultLocale || lastModified > translationsAdded ? lastModified : translationsAdded,
        changeFrequency: 'monthly' as const,
        priority,
        alternates: { languages: path.startsWith('/guides/') ? guideLanguageAlternates(path, absoluteUrl) : pathLanguageAlternates(path, absoluteUrl) },
      })),
    ),
    ...pages.flatMap(({ page, changeFrequency, priority }) =>
      locales.map((locale) => ({
        url: absoluteUrl(localizedPath(locale.code, page)),
        ...(contentUpdated[page] ? { lastModified: contentUpdated[page] } : {}),
        changeFrequency,
        priority,
        alternates: {
          languages: localizedLanguageAlternates(page, true, absoluteUrl),
        },
      })),
    ),
    // The voice page, the shop-types hub and the eight shop-type pages, in the languages they are published in.
    ...[{ path: voicePagePath, priority: 0.8 }, { path: shopHubPath, priority: 0.7 }, ...shopSlugs.map((slug) => ({ path: `${shopHubPath}/${slug}`, priority: 0.7 }))].flatMap(({ path, priority }) =>
      shopLocales.map((locale) => ({
        url: absoluteUrl(shopHref(locale, path)),
        lastModified: day(shopPagesUpdated),
        changeFrequency: 'monthly' as const,
        priority,
        alternates: { languages: pathLanguageAlternatesFor(path, shopLocales, absoluteUrl) },
      })),
    ),
    ...englishPages.map(({ path, changeFrequency, priority }) => ({
      url: absoluteUrl(path),
      lastModified: refundUpdated,
      changeFrequency,
      priority,
    })),
    // The free GST bill maker: English only.
    { url: absoluteUrl(gstBillToolPath), lastModified: day(gstBillToolUpdated), changeFrequency: 'monthly' as const, priority: 0.7 },
    // Comparison pages: English only, so no language alternates.
    ...[compareHub.path, ...comparisons.map(({ slug }) => comparePath(slug))].map((path) => ({
      url: absoluteUrl(path),
      lastModified: day(compareModified),
      changeFrequency: 'monthly' as const,
      priority: path === compareHub.path ? 0.6 : 0.7,
    })),
  ];
}
