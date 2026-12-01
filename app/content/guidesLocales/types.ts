import type { Locale } from '../../i18n';
import { guideTitles } from './labels';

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

/** Guides every language must have. */
export const coreGuideKeys = {
  'how-to-choose-a-billing-app-for-your-shop': 'choose',
  'voice-billing-for-kirana': 'voice',
  'gst-billing-for-small-shops': 'gst',
  'stock-tracking-for-small-shops': 'stock',
} as const;

/** Guides a language may have. English always has them; a translation appears once its JSON file exists. */
export const optionalGuideKeys = {
  'how-to-make-a-bill-on-your-phone': 'phoneBill',
  'how-to-make-a-bill-without-a-gst-number': 'noGstBill',
  'how-to-send-a-bill-on-whatsapp': 'whatsappBill',
  'billing-machine-or-billing-app': 'machineOrApp',
  'how-to-keep-a-stock-register-on-your-phone': 'stockRegister',
} as const;

export const guideKeys = { ...coreGuideKeys, ...optionalGuideKeys } as const;

export type GuideSlug = keyof typeof guideKeys;
export type GuideKey = (typeof guideKeys)[GuideSlug];
export type CoreGuideKey = (typeof coreGuideKeys)[keyof typeof coreGuideKeys];
export type OptionalGuideKey = (typeof optionalGuideKeys)[keyof typeof optionalGuideKeys];
export type TranslatedLocale = Exclude<Locale, 'en'>;
export type LocaleGuides = { common: CommonCopy; about: AboutCopy } & Record<CoreGuideKey, GuideCopy> & Partial<Record<OptionalGuideKey, GuideCopy>>;

const localizedRoots = new Set(['', 'pricing', 'udhaar', 'contact', 'privacy-policy', 'terms-of-service', 'account', 'about', 'guides']);
/** Pages translated into some languages only. Elsewhere the link stays on the English page. */
const partlyLocalizedRoots: Record<string, readonly Locale[]> = { 'voice-billing': ['hi'], 'billing-app-for': ['hi'] };

/** Turns an English site path into the same page in another language, when that page is translated. */
export function localHref(locale: Locale, href: string) {
  if (locale === 'en' || !href.startsWith('/')) return href;
  const root = href.slice(1).split(/[/#?]/)[0];
  if (!localizedRoots.has(root) && !partlyLocalizedRoots[root]?.includes(locale)) return href;
  // A guide that is not translated into this language keeps its English address.
  const guide = href.match(/^\/guides\/([a-z0-9-]+)/)?.[1];
  if (guide && !(guide in (guideTitles[locale] ?? {}))) return href;
  return href === '/' ? `/${locale}` : `/${locale}${href.startsWith('/#') ? href.slice(1) : href}`;
}
