import type { Locale } from '../../i18n';

/**
 * Translated About and guide pages. Text may hold **bold** and [link](/path) only.
 * Links are written as English paths; the renderer adds the language prefix.
 */
export type Block =
  | { p: string }
  | { ol: string[] }
  | { ul: string[] }
  | { table: { caption: string; head: string[]; rows: string[][] } }
  | { shots: Array<{ title: string; alt: string; caption: string }> }
  | { apps: true }
  | { social: string };

export type Section = { h?: string; blocks: Block[] };

export type GuideCopy = {
  title: string;
  description: string;
  summary: string;
  lead: string;
  sections: Section[];
  faqHeading: string;
  faq: Array<{ q: string; a: string }>;
};

export type AboutCopy = { title: string; description: string; h1: string; lead: string; sections: Section[] };

export type CommonCopy = {
  about: string;
  guides: string;
  byline: string;
  /** One sentence under each guide saying who wrote it; the renderer adds the About link. */
  authorLine: string;
  moreGuides: string;
  tryHeading: string;
  tryText: string;
  openShot: string;
  hubTitle: string;
  hubDescription: string;
  hubH1: string;
  hubLead: string;
};

export const guideKeys = {
  'how-to-choose-a-billing-app-for-your-shop': 'choose',
  'voice-billing-for-kirana': 'voice',
  'gst-billing-for-small-shops': 'gst',
  'stock-tracking-for-small-shops': 'stock',
} as const;

export type GuideSlug = keyof typeof guideKeys;
export type GuideKey = (typeof guideKeys)[GuideSlug];
export type TranslatedLocale = Exclude<Locale, 'en'>;
export type LocaleGuides = { common: CommonCopy; about: AboutCopy } & Record<GuideKey, GuideCopy>;

const localizedRoots = new Set(['', 'pricing', 'udhaar', 'contact', 'privacy-policy', 'terms-of-service', 'account', 'about', 'guides']);

/** Turns an English site path into the same page in another language, when that page is translated. */
export function localHref(locale: Locale, href: string) {
  if (locale === 'en' || !href.startsWith('/')) return href;
  const root = href.slice(1).split(/[/#?]/)[0];
  if (!localizedRoots.has(root)) return href;
  return href === '/' ? `/${locale}` : `/${locale}${href.startsWith('/#') ? href.slice(1) : href}`;
}
