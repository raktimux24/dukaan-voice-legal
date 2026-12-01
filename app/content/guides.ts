import { defaultLocale, locales, type Locale } from '../i18n';
import { guideTitles } from './guidesLocales/labels';

/** Every published guide, in the order shown on /guides. One list feeds the hub, footer, sitemap and schema. */
export const guides = [
  {
    path: '/guides/how-to-choose-a-billing-app-for-your-shop',
    title: 'How to choose a billing app for your shop',
    summary: 'Compare speaking, typing, barcode and paper billing, and check eight things before you move your shop onto an app.',
    published: '2026-12-01',
    modified: '2026-12-02',
  },
  {
    path: '/guides/voice-billing-for-kirana',
    title: 'How to use voice billing in your shop',
    summary: 'Set up products, speak a sale, check quantities, take cash or UPI, record udhaar and share the bill.',
    published: '2026-10-01',
    modified: '2026-10-15',
  },
  {
    path: '/guides/gst-billing-for-small-shops',
    title: 'GST billing for your shop: what to set up first',
    summary: 'What to enter before your first GST bill, what to check on each bill, and which records to keep for review.',
    published: '2026-12-01',
    modified: '2026-12-02',
  },
  {
    path: '/guides/stock-tracking-for-small-shops',
    title: 'How to keep stock right in your shop',
    summary: 'Opening stock, sales, deliveries, adjustments and counts: the five things that change stock and how to record each one.',
    published: '2026-12-01',
    modified: '2026-12-02',
  },
  {
    path: '/guides/how-to-make-a-bill-on-your-phone',
    title: 'How to make a bill on your phone',
    summary: 'Add your products once, then speak, search or scan the items, take cash, UPI or udhaar, and share the bill.',
    published: '2026-12-02',
    modified: '2026-12-02',
  },
  {
    path: '/guides/how-to-make-a-bill-without-a-gst-number',
    title: 'How to make a bill without a GST number',
    summary: 'What a shop without GST registration can put on a bill, what it must leave off, and how the app handles it.',
    published: '2026-12-02',
    modified: '2026-12-02',
  },
  {
    path: '/guides/how-to-send-a-bill-on-whatsapp',
    title: 'How to send a bill on WhatsApp',
    summary: 'Send a bill as a message, an image or a PDF, from the phone or the browser, and what to check before you send.',
    published: '2026-12-02',
    modified: '2026-12-02',
  },
  {
    path: '/guides/billing-machine-or-billing-app',
    title: 'Billing machine or billing app: which does a small shop need?',
    summary: 'A plain comparison of a hardware billing machine and a billing app on your phone, and when each one is the better buy.',
    published: '2026-12-02',
    modified: '2026-12-02',
  },
  {
    path: '/guides/how-to-keep-a-stock-register-on-your-phone',
    title: 'How to keep a stock register on your phone',
    summary: 'Turn the paper register’s columns (opening, in, out, balance) into entries on your phone, and keep them right.',
    published: '2026-12-02',
    modified: '2026-12-02',
  },
] as const;

export type Guide = (typeof guides)[number];

export function guideFor(path: Guide['path']): Guide {
  return guides.find((guide) => guide.path === path)!;
}

const slugOf = (path: string) => path.replace('/guides/', '');

/** The languages a guide is published in. English has every guide; a translation exists once its copy does. */
export function guideLocaleCodes(path: string): Locale[] {
  return locales.map((locale) => locale.code).filter((code) => code === defaultLocale || slugOf(path) in (guideTitles[code] ?? {}));
}

/** The guides published in a language, in hub order. */
export function guidesFor(locale: Locale): Guide[] {
  return guides.filter((guide) => guideLocaleCodes(guide.path).includes(locale));
}

/** hreflang map for a guide, listing only the languages it is published in. */
export function guideLanguageAlternates(path: string, absoluteUrl: (path: string) => string = (value) => value) {
  const codes = guideLocaleCodes(path);
  return locales.filter((locale) => codes.includes(locale.code)).reduce<Record<string, string>>(
    (acc, locale) => {
      acc[locale.hreflang] = absoluteUrl(locale.code === defaultLocale ? path : `/${locale.code}${path}`);
      return acc;
    },
    { 'x-default': absoluteUrl(path) },
  );
}
