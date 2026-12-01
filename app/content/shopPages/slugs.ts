import type { Locale } from '../../i18n';

/**
 * The voice page, the shop-types hub and the eight shop-type pages. They exist
 * only in the languages listed here; every other language keeps its old links.
 * This file stays free of page copy so the home page can import it cheaply.
 */
export const shopLocales = ['en', 'hi'] as const;
export type ShopLocale = (typeof shopLocales)[number];

export const shopSlugs = [
  'kirana-and-general-stores',
  'medical-stores',
  'hardware-shops',
  'clothing-shops',
  'mobile-and-electronics-shops',
  'stationery-and-book-shops',
  'bakeries-sweet-shops-and-eateries',
  'repair-and-service-shops',
] as const;
export type ShopSlug = (typeof shopSlugs)[number];

/** The page for each "Who it's for" tile on the home page, in tile order: General, Food, Fashion, Electronics, Stationery, Medical, Hardware, Services. */
export const tileShopSlugs: readonly ShopSlug[] = [
  'kirana-and-general-stores',
  'bakeries-sweet-shops-and-eateries',
  'clothing-shops',
  'mobile-and-electronics-shops',
  'stationery-and-book-shops',
  'medical-stores',
  'hardware-shops',
  'repair-and-service-shops',
];

export const shopHubPath = '/billing-app-for';
export const voicePagePath = '/voice-billing';
/** The date these pages' content last changed. */
export const shopPagesUpdated = '2026-12-02';

export function hasShopPages(locale: Locale): locale is ShopLocale {
  return (shopLocales as readonly string[]).includes(locale);
}

/** An English path under the hub or the voice page, in the reader's language. */
export function shopHref(locale: ShopLocale, path: string) {
  return locale === 'en' ? path : `/${locale}${path}`;
}

/** Link text used in the header and footers. */
export const shopNavLabels: Record<ShopLocale, { shops: string; hub: string; voice: string }> = {
  en: { shops: 'Shops', hub: 'Billing by shop type', voice: 'What is voice billing' },
  hi: { shops: 'दुकानें', hub: 'हर तरह की दुकान के लिए बिलिंग', voice: 'वॉइस बिलिंग क्या है' },
};
