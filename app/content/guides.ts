/** Every published guide, in the order shown on /guides. One list feeds the hub, footer, sitemap and schema. */
export const guides = [
  {
    path: '/guides/how-to-choose-a-billing-app-for-your-shop',
    title: 'How to choose a billing app for your shop',
    summary: 'Compare speaking, typing, barcode and paper billing, and check eight things before you move your shop onto an app.',
    published: '2026-12-01',
    modified: '2026-12-01',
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
    modified: '2026-12-01',
  },
  {
    path: '/guides/stock-tracking-for-small-shops',
    title: 'How to keep stock right in your shop',
    summary: 'Opening stock, sales, deliveries, adjustments and counts: the five things that change stock and how to record each one.',
    published: '2026-12-01',
    modified: '2026-12-01',
  },
] as const;

export type Guide = (typeof guides)[number];

export function guideFor(path: Guide['path']): Guide {
  return guides.find((guide) => guide.path === path)!;
}
