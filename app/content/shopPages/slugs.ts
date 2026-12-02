import type { Locale } from '../../i18n';

/**
 * The voice page, the shop-types hub and the eight shop-type pages, in the languages
 * listed here. This file stays free of page copy so the home page can import it cheaply.
 */
export const shopLocales = ['en', 'hi', 'bn', 'ta', 'te', 'mr', 'kn', 'gu', 'ml', 'pa', 'or'] as const;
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
  bn: { shops: 'দোকান', hub: 'দোকানের ধরন অনুযায়ী বিলিং', voice: 'ভয়েস বিলিং কী' },
  ta: { shops: 'கடைகள்', hub: 'கடை வகைப்படி பில்லிங்', voice: 'வாய்ஸ் பில்லிங் என்றால் என்ன' },
  te: { shops: 'షాపులు', hub: 'షాపు రకం ప్రకారం బిల్లింగ్', voice: 'వాయిస్ బిల్లింగ్ అంటే ఏమిటి' },
  mr: { shops: 'दुकाने', hub: 'दुकानाच्या प्रकारानुसार बिलिंग', voice: 'व्हॉइस बिलिंग म्हणजे काय' },
  kn: { shops: 'ಅಂಗಡಿಗಳು', hub: 'ಅಂಗಡಿ ಪ್ರಕಾರದ ಪ್ರಕಾರ ಬಿಲ್ಲಿಂಗ್', voice: 'ವಾಯ್ಸ್ ಬಿಲ್ಲಿಂಗ್ ಎಂದರೇನು' },
  gu: { shops: 'દુકાનો', hub: 'દુકાનના પ્રકાર મુજબ બિલિંગ', voice: 'વૉઇસ બિલિંગ શું છે' },
  ml: { shops: 'കടകൾ', hub: 'കടയുടെ തരം അനുസരിച്ച് ബില്ലിംഗ്', voice: 'വോയ്‌സ് ബില്ലിംഗ് എന്താണ്' },
  pa: { shops: 'ਦੁਕਾਨਾਂ', hub: 'ਦੁਕਾਨ ਦੀ ਕਿਸਮ ਮੁਤਾਬਕ ਬਿਲਿੰਗ', voice: 'ਵੌਇਸ ਬਿਲਿੰਗ ਕੀ ਹੈ' },
  or: { shops: 'ଦୋକାନ', hub: 'ଦୋକାନ ପ୍ରକାର ଅନୁସାରେ ବିଲିଂ', voice: 'ଭଏସ୍ ବିଲିଂ କ’ଣ' },
};
