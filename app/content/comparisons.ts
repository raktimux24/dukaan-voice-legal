/**
 * Facts for the /compare pages.
 *
 * Every statement about another company comes from that company's own public page,
 * read on the date in `factsCheckedOn`, and carries the key of the page it came from.
 * To recheck: read each page in `sources` again, edit the cells and questions that
 * changed, then change `factsCheckedOn`. Change the date only after a real recheck.
 *
 * Rules: facts, not judgements. "Not stated on their public pages" means the pages
 * listed did not say it; it never means the product lacks the feature. Statements
 * about Samaan Bol come only from this site's public pages.
 */

/** The day every source below was last read. */
export const factsCheckedOn = '2026-12-02';
export const comparePublished = '2026-12-02';
export const compareModified = '2026-12-02';

export const sources = {
  V1: { label: 'vyaparapp.in', url: 'https://vyaparapp.in/' },
  V2: { label: 'vyaparapp.in/pricing', url: 'https://vyaparapp.in/pricing' },
  V3: { label: 'vyaparapp.in/gst-billing-app', url: 'https://vyaparapp.in/gst-billing-app' },
  V4: { label: 'Vyapar blog', url: 'https://vyaparapp.in/blog/vyapar-app-features/' },
  V5: { label: 'Vyapar on Google Play', url: 'https://play.google.com/store/apps/details?id=in.android.vyapar&hl=en_IN&gl=IN' },
  M1: { label: 'mybillbook.in', url: 'https://mybillbook.in/' },
  M2: { label: 'mybillbook.in/pricing', url: 'https://mybillbook.in/pricing' },
  M3: { label: 'myBillBook on Google Play', url: 'https://play.google.com/store/apps/details?id=com.valorem.flobooks&hl=en_IN&gl=IN' },
  M5: { label: 'myBillBook comparison page', url: 'https://mybillbook.in/s/mybillbook-vs-marg-vyapar-tally-and-zoho-books/' },
  K1: { label: 'khatabook.com', url: 'https://khatabook.com/' },
  K2: { label: 'Khatabook on Google Play', url: 'https://play.google.com/store/apps/details?id=com.vaibhavkalpe.android.khatabook&hl=en_IN&gl=IN' },
  B1: { label: 'billzap.app', url: 'https://billzap.app/' },
  B2: { label: 'billzap.app/features', url: 'https://billzap.app/features/' },
  B3: { label: 'BillZap on Google Play', url: 'https://play.google.com/store/apps/details?id=com.billzap.app&hl=en_IN&gl=IN' },
  D1: { label: 'dukaanai.co.in', url: 'https://www.dukaanai.co.in/' },
  D2: { label: 'Dukaan AI on Google Play', url: 'https://play.google.com/store/apps/details?id=com.dukaan.ai&hl=en_IN&gl=IN' },
  T1: { label: 'Total Bill on Google Play', url: 'https://play.google.com/store/apps/details?id=com.totalbill&hl=en_IN&gl=IN' },
  T2: { label: 'totalbill.vercel.app', url: 'https://totalbill.vercel.app' },
  P1: { label: 'pilloo.ai', url: 'https://pilloo.ai/' },
  P2: { label: 'Pilloo AI on Google Play', url: 'https://play.google.com/store/apps/details?id=com.pilloo.pillooai&hl=en_IN&gl=IN' },
  H1: { label: 'hisaabnow.com', url: 'https://hisaabnow.com/' },
  H2: { label: 'hisaabnow.com/about', url: 'https://hisaabnow.com/about' },
} as const;

export type SourceKey = keyof typeof sources;
/** Text with the pages it rests on. No keys means the text says nothing about another company, or says a page did not state something. */
export type Fact = { text: string; from?: SourceKey[] };

export type ProductId = 'samaanbol' | 'vyapar' | 'mybillbook' | 'khatabook' | 'billzap' | 'dukaanai' | 'totalbill' | 'pilloo' | 'hisaabnow';
export type RowId = 'platforms' | 'free' | 'paid' | 'voice' | 'barcode' | 'gst' | 'eway' | 'stock' | 'credit' | 'staff' | 'sharing' | 'offline' | 'shops';

export const rowLabels: Record<RowId, string> = {
  platforms: 'Platforms',
  free: 'Free plan',
  paid: 'Paid price',
  voice: 'Voice billing and languages',
  barcode: 'Barcode',
  gst: 'GST invoices',
  eway: 'E-invoice and e-way bill',
  stock: 'Stock',
  credit: 'Customer credit',
  staff: 'Staff and roles',
  sharing: 'Printing and WhatsApp',
  offline: 'Without internet',
  shops: 'Shop types listed',
};
export const rowOrder = Object.keys(rowLabels) as RowId[];

const notStated = 'Not stated on their public pages.';

export type Product = { name: string; pagesRead: SourceKey[]; cells: Record<RowId, Fact> };

export const products: Record<ProductId, Product> = {
  samaanbol: {
    name: 'Samaan Bol',
    pagesRead: [],
    cells: {
      platforms: { text: 'Android (Google Play), iPhone (App Store) and a browser at samaanbol.space/shop. A Windows or Mac app is not listed on our public pages.' },
      free: { text: 'Yes: ₹0, no card. Manual billing, barcode billing, products and stock, cash and UPI QR bills, GST-enabled billing, shared shop access, today’s totals and 7-day activity.' },
      paid: { text: 'Premium: ₹499 a month or ₹3,999 a year, per shop. Adds voice billing in the phone app, udhaar and customer balances, and full sales reports and history. Eligible new shops get 7 days of Premium, no card.' },
      voice: { text: 'Yes, in Premium, in the phone app. It needs an internet connection. Hindi, Bengali, Tamil, Telugu, Marathi, Kannada, Gujarati, Malayalam and English, including Hinglish. You check the bill before the sale is completed.' },
      barcode: { text: 'Yes: barcode billing is in Free.' },
      gst: { text: 'GST-enabled billing is in Free and depends on the shop’s registration and tax setup. Samaan Bol does not file GST returns.' },
      eway: { text: 'Not listed on our public pages.' },
      stock: { text: 'Products and stock are in Free. Tracked stock updates with the completed sale.' },
      credit: { text: 'Udhaar and customer balances, attached to the customer and the bill. Premium only. Payment reminders are not listed on our public pages.' },
      staff: { text: 'Shared shop access is in Free. Owner, manager and helper roles.' },
      sharing: { text: 'A bill can be shared on WhatsApp. Thermal printing is not listed on our public pages.' },
      offline: { text: 'Voice billing needs an internet connection. For the rest, see the app.' },
      shops: { text: 'Eight shop types: General, Food, Fashion, Electronics, Stationery, Medical, Hardware and Services. Restaurants can bill at the counter; table orders and kitchen tickets are not supported.' },
    },
  },
  vyapar: {
    name: 'Vyapar',
    pagesRead: ['V1', 'V2', 'V3', 'V4', 'V5'],
    cells: {
      platforms: { text: '“Available for Windows, MAC, Android & iOS”.', from: ['V1'] },
      free: { text: '“Lifetime Free Plan Available”. Its FAQ describes a lifetime free plan with basic features for mobile users and a free trial for desktop; its blog says the desktop trial is 15 days. The limits of the free plan are not stated on their public pages.', from: ['V3', 'V4'] },
      paid: { text: 'Pricing page on 2 December 2026, 1-year plans. Mobile: Silver ₹699, Gold ₹799. Desktop + Mobile: Silver ₹4,399, Gold ₹4,799. Each was shown beside a higher struck-through price. Desktop-only plans and other durations were not read.', from: ['V2'] },
      voice: { text: 'Voice billing: not stated on their public pages. App languages: “9+ Indian Languages”; the page names Hindi, English, Tamil, Telugu, Marathi, Gujarati, Bengali and Kannada.', from: ['V1', 'V3'] },
      barcode: { text: '“Barcode Generator & Scanner”.', from: ['V1'] },
      gst: { text: 'Yes: GST billing and invoicing.', from: ['V1', 'V5'] },
      eway: { text: '“E-invoice & E-way Bill Creation”. On the pricing page (Desktop + Mobile, 2 December 2026), e-way bills are “10 per month” in Silver and “unlimited” in Gold.', from: ['V1', 'V2'] },
      stock: { text: '“Smart Inventory Management”; low-stock alerts, stock levels and categories. Its blog lists item columns for batch, MRP and expiry date.', from: ['V1', 'V5', 'V4'] },
      credit: { text: 'Payment reminders on WhatsApp; a party dues report; “Set credit limit for parties” in the plan comparison.', from: ['V1', 'V4', 'V2'] },
      staff: { text: '“Role Based Access” and “Multi-User Control”.', from: ['V1'] },
      sharing: { text: 'Thermal printer integration; “WhatsApp Billing & Reminders”.', from: ['V1', 'V3'] },
      offline: { text: '“Work Without Internet”, syncing on reconnect.', from: ['V1'] },
      shops: { text: 'Retailers, wholesalers and distributors, manufacturers; grocery, supermarket, jewellery, cloth shop, electronics, restaurant, pharmacy, hospitals, hotel, salon and spa, transportation, mobile shop.', from: ['V1'] },
    },
  },
  mybillbook: {
    name: 'myBillBook',
    pagesRead: ['M1', 'M2', 'M3', 'M5'],
    cells: {
      platforms: { text: '“Available on PC, Web, Android & iOS”. On the pricing page, Plus covers Android, iOS and Web; Pro and Pro Max add Desktop.', from: ['M1', 'M2'] },
      free: { text: 'No free plan is listed on the pricing page. Its pricing FAQ says first-time users can take a free trial by downloading the mobile app; the Google Play listing says “14-Day Free Trial”. All plans carry a “7 days money back guarantee”.', from: ['M2', 'M3'] },
      paid: { text: 'Pricing page on 2 December 2026, yearly tab. Plus: ₹3,490 a year (shown as ₹291/month, billed annually). Pro: ₹3,990 a year (shown as ₹333/month, billed annually). Pro Max: “Starts at” ₹570/month, billed annually. Each was shown beside a higher struck-through price. Its comparison page gives Plus ₹349/month and Pro ₹399/month billed monthly. The Google Play listing names a “Silver plan” at ₹399/year.', from: ['M2', 'M5', 'M3'] },
      voice: { text: 'Voice billing: not stated on their public pages. App languages on the Google Play listing: English, Hindi, Hinglish, Gujarati and Tamil.', from: ['M3'] },
      barcode: { text: '“Scan barcodes for faster billing”; barcode generation and printing vary by plan.', from: ['M1', 'M2'] },
      gst: { text: '“Create GST & Non-GST Invoices”.', from: ['M1'] },
      eway: { text: 'Both are listed as features. On the pricing page, e-invoicing and “E-Way Bills (Unlimited)” are in Pro Max.', from: ['M1', 'M2'] },
      stock: { text: '“Track Stock in Real Time”; multiple godowns and low-stock alerts; “batch tracking, expiry management”.', from: ['M1', 'M3'] },
      credit: { text: '“Send WhatsApp and SMS payment reminders”, with UPI links.', from: ['M1'] },
      staff: { text: '“Multi-User Access for Teams”; “Assign staff roles”. Plus: 1 user + 1 CA. Pro Max: 3 users + 1 CA.', from: ['M1', 'M3', 'M2'] },
      sharing: { text: '“Thermal Prints”, with A4 and A5; bills shared by WhatsApp, email or SMS.', from: ['M1', 'M3'] },
      offline: { text: notStated },
      shops: { text: 'Retail, distribution, wholesale, manufacturing, service-based, restaurants, hotel, pharmacy, FMCG, textile, electronics; kirana stores, apparel stores, mobile shops, hardware shops.', from: ['M1', 'M2'] },
    },
  },
  khatabook: {
    name: 'Khatabook',
    pagesRead: ['K1', 'K2'],
    cells: {
      platforms: { text: 'Play Store and App Store links, plus “Khatabook on Desktop” with phone-number login.', from: ['K1'] },
      free: { text: 'Homepage: “5 Cr+ Businesses using our free apps”.', from: ['K1'] },
      paid: { text: 'Paid plans and prices: not stated on their public pages.' },
      voice: { text: 'Voice entry: not stated on their public pages. App languages on the Google Play listing: English, Hindi “or 10+ regional languages”.', from: ['K2'] },
      barcode: { text: notStated },
      gst: { text: 'The Google Play listing says it generates GST and non-GST invoices and shares them on WhatsApp.', from: ['K2'] },
      eway: { text: notStated },
      stock: { text: 'Stock monitoring, low-stock alerts and item-wise reports.', from: ['K2'] },
      credit: { text: 'A credit and debit ledger for each customer; payment reminders by SMS or WhatsApp, several at once; “Auto Reminders”.', from: ['K2', 'K1'] },
      staff: { text: '“Easy access for both staff and business owners”; several businesses from one account. Named roles: not stated on their public pages.', from: ['K1'] },
      sharing: { text: 'Invoices shared on WhatsApp. Thermal printing: not stated on their public pages.', from: ['K2'] },
      offline: { text: 'Homepage: data is backed up automatically when connected to the internet. Whether entries can be made offline is not stated on their public pages.', from: ['K1'] },
      shops: { text: 'Retail shops, kirana stores, garment businesses “and more”.', from: ['K2'] },
    },
  },
  billzap: {
    name: 'BillZap',
    pagesRead: ['B1', 'B2', 'B3'],
    cells: {
      platforms: { text: 'Android only (7.0 and above). Its FAQ says it is not on iPhone or computer. A “Try in browser” demo is linked.', from: ['B1'] },
      free: { text: '“Free. No paid tier, no trial, no invoice limit”. No sign-up or account.', from: ['B1'] },
      paid: { text: 'No paid plan, by the same statement.', from: ['B1'] },
      voice: { text: 'Yes. You speak the item and amount, the invoice fills in, and you check it before saving. Twelve languages: English, Hindi, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati, Bengali, Punjabi, Odia and Urdu.', from: ['B1', 'B2', 'B3'] },
      barcode: { text: notStated },
      gst: { text: 'Yes: GSTIN, HSN/SAC on each line, CGST + SGST or IGST by place of supply; a GSTR-1 summary export as PDF or CSV.', from: ['B1', 'B3'] },
      eway: { text: 'Its Google Play listing states that BillZap does not generate e-invoices (IRN) or e-way bills.', from: ['B3'] },
      stock: { text: 'Stock reduces as bills are made; low-stock and out-of-stock alerts; margin per product.', from: ['B2', 'B3'] },
      credit: { text: 'A dues ledger sorted oldest first, with ageing buckets; a WhatsApp reminder with a UPI link.', from: ['B1', 'B2'] },
      staff: { text: 'Staff accounts: not stated on their public pages. Data is kept on one phone, with no account or server.', from: ['B1'] },
      sharing: { text: 'Prints to a WiFi or Bluetooth printer; the bill PDF is shared on WhatsApp.', from: ['B1', 'B3'] },
      offline: { text: 'Fully offline. Nothing syncs; the backup is a file the user keeps.', from: ['B1'] },
      shops: { text: 'Kirana and general stores, medical shops, hardware, electronics, mobile and textile shops, wholesalers and distributors, service providers.', from: ['B3'] },
    },
  },
  dukaanai: {
    name: 'Dukaan AI',
    pagesRead: ['D1', 'D2'],
    cells: {
      platforms: { text: 'An Android app, plus a separate “Wholesale” desktop web app. iOS: not stated on their public pages.', from: ['D1'] },
      free: { text: '“Retail Essentials”: ₹0, 1 phone. Customer khata, manual billing, offline use, WhatsApp statement sharing and a basic daily cash summary.', from: ['D1'] },
      paid: { text: 'Website on 2 December 2026, per 28 days plus GST: Dukaan Cloud ₹149, Dukaan AI Pro ₹199, Dukaan Business ₹249. New shops get a 7-day free trial of AI Pro.', from: ['D1'] },
      voice: { text: 'Yes, in the AI Pro plan. The Google Play listing names Hindi, English, Hinglish, Marathi, Gujarati and Bengali “and more”.', from: ['D1', 'D2'] },
      barcode: { text: 'Camera and USB or Bluetooth barcode scanning. Barcode scanner support is listed from the Dukaan Cloud plan.', from: ['D1', 'D2'] },
      gst: { text: 'GST and non-GST invoices; GSTR-1 and GSTR-3B ready exports.', from: ['D1'] },
      eway: { text: notStated },
      stock: { text: 'Real-time stock, low-stock alerts and inventory valuation; expiry alerts.', from: ['D1', 'D2'] },
      credit: { text: 'A digital khata (udhar) ledger; WhatsApp reminders with a UPI pay link, listed under AI Pro.', from: ['D1', 'D2'] },
      staff: { text: 'Dukaan Business: the owner plus up to 3 helper phones, and a cashier mode that hides margins.', from: ['D1'] },
      sharing: { text: '2-inch and 3-inch Bluetooth thermal printers; PDF bills sent to the customer’s WhatsApp.', from: ['D2', 'D1'] },
      offline: { text: 'Billing, barcode scanning and khata entries work with no internet and sync on reconnect.', from: ['D1', 'D2'] },
      shops: { text: 'Kirana, grocery, general stores, supermarkets, mobile, electronics and hardware, garments and footwear, medical stores, fruit, vegetable and dairy, bakeries and sweet shops, wholesalers and distributors.', from: ['D2'] },
    },
  },
  totalbill: {
    name: 'Total Bill',
    pagesRead: ['T1', 'T2'],
    cells: {
      platforms: { text: 'Android (Google Play listing). iOS, web and desktop: not stated on their public pages.', from: ['T1'] },
      free: { text: 'The Google Play price is ₹0.', from: ['T1'] },
      paid: { text: 'Plans and prices: not stated on their public pages. Its privacy page says multi-device sync depends on the “subscription tier”.', from: ['T2'] },
      voice: { text: 'Yes: voice input for product names and quantities. Voice languages: not stated on their public pages.', from: ['T1'] },
      barcode: { text: 'Barcode scanning to add products to a bill.', from: ['T1'] },
      gst: { text: 'Not stated on its Google Play listing. Its privacy page mentions PDF invoices and tax reports.', from: ['T2'] },
      eway: { text: notStated },
      stock: { text: 'Product and stock management; low-stock warnings and inventory valuation.', from: ['T1', 'T2'] },
      credit: { text: 'A “Smart ledger” for customer dues, payments and balances. Reminders: not stated on their public pages.', from: ['T1'] },
      staff: { text: '“Multi-staff support”. Named roles: not stated on their public pages.', from: ['T1'] },
      sharing: { text: 'Bluetooth or USB thermal receipt printers; bills shared through WhatsApp.', from: ['T1'] },
      offline: { text: 'Its privacy page describes offline-first operation with optional cloud sync and backup.', from: ['T2'] },
      shops: { text: 'Kirana stores, general stores, small retailers, grocery shops.', from: ['T1'] },
    },
  },
  pilloo: {
    name: 'Pilloo AI',
    pagesRead: ['P1', 'P2'],
    cells: {
      platforms: { text: 'Android, and a WhatsApp assistant channel. iOS, web and desktop: not stated on their public pages.', from: ['P1'] },
      free: { text: '“Try Pilloo Free Today! No Credit Card Required”.', from: ['P1'] },
      paid: { text: 'Plan names and prices: not stated on their public pages.' },
      voice: { text: 'Yes: invoices, receipts, payments, quotations, e-invoices and e-way bills by voice. “12 languages”; the page shows Hindi, English, Tamil, Telugu and “+8 more”.', from: ['P1'] },
      barcode: { text: notStated },
      gst: { text: '“GST-ready invoices”.', from: ['P1'] },
      eway: { text: 'E-invoice generation with submission through the IRP portal; e-way bill generation from an invoice.', from: ['P1'] },
      stock: { text: notStated },
      credit: { text: 'Customer and supplier account statements; receivables and payables lists. Reminders: not stated on their public pages.', from: ['P2'] },
      staff: { text: 'Multiple users with feature permissions; the example shows Admin, Manager and Staff.', from: ['P1'] },
      sharing: { text: 'Invoices sent on WhatsApp. Thermal printing: not stated on their public pages.', from: ['P1'] },
      offline: { text: notStated },
      shops: { text: 'Kirana stores, service businesses, retail stores, restaurants, medical shops.', from: ['P1'] },
    },
  },
  hisaabnow: {
    name: 'HisaabNow',
    pagesRead: ['H1', 'H2'],
    cells: {
      platforms: { text: '“Android (PWA) and desktop browser (King plan)”. iOS and a Windows app: not stated on their public pages.', from: ['H2'] },
      free: { text: 'No free plan. A 7-day trial at ₹0 with all features, no card.', from: ['H1'] },
      paid: { text: 'Website on 2 December 2026. Pro: ₹499 a month billed monthly, or ₹4,990 a year; 1 outlet. King: ₹799 a month billed monthly, or ₹7,990 a year; up to 5 outlets.', from: ['H1'] },
      voice: { text: 'Yes, listed in the Pro plan: Hindi and English, including Hindi numerals and mixed Hinglish. The interface is in English and Hindi.', from: ['H1', 'H2'] },
      barcode: { text: 'Phone-camera barcode scanning; USB scanners supported.', from: ['H1'] },
      gst: { text: 'GST bills with HSN codes, GSTIN and a CGST/SGST/IGST split; report export.', from: ['H1'] },
      eway: { text: notStated },
      stock: { text: 'Real-time stock, low-stock alerts, fast and slow movers; ingredient-level tracking for cafés.', from: ['H1'] },
      credit: { text: 'Udhaar khaata with automatic WhatsApp reminders when a debt crosses 7 or 14 days.', from: ['H1'] },
      staff: { text: 'Staff and commission tracking per person; per-outlet staff on King. Access roles: not stated on their public pages.', from: ['H1'] },
      sharing: { text: 'Any standard Bluetooth thermal printer; a kitchen printer for restaurants; receipts sent on WhatsApp.', from: ['H1'] },
      offline: { text: '“Works offline · auto cloud sync”.', from: ['H1'] },
      shops: { text: 'Salons, cafés, restaurants, sweet shops and grocery or kirana shops; its About page adds bakeries.', from: ['H1', 'H2'] },
    },
  },
};

export type Faq = { q: string; a: string; from?: SourceKey[] };
export type Comparison = {
  slug: string;
  /** <title>, in the searcher's words. */
  title: string;
  description: string;
  h1: string;
  /** Shown on the hub and in "more comparisons". */
  cardTitle: string;
  summary: string;
  /** Two sentences that answer the search. */
  verdict: Fact;
  /** One paragraph naming each product with its own description. */
  intro?: { heading: string; items: Array<{ id: ProductId; fact: Fact }> };
  columns: ProductId[];
  tableCaption: string;
  /** "Choose <them> if…" paragraphs, then "Choose Samaan Bol if…". */
  choose: Array<{ heading: string; fact: Fact }>;
  faq: Faq[];
};

/** What Samaan Bol does and does not do, repeated on every comparison. */
export const samaanBolLimits = [
  'Voice billing is a Premium feature, works in the phone app and needs an internet connection.',
  'Samaan Bol does not file GST returns. GST billing depends on the shop’s registration and tax setup.',
  'Restaurants and eateries can bill at the counter. Table orders and kitchen tickets are not supported.',
  'E-invoices, e-way bills, a Windows or Mac app and thermal printing are not listed on our public pages. If you need one of them, choose a product that lists it.',
  'Everyday billing and stock are free. Premium is ₹499 a month or ₹3,999 a year, per shop.',
];

const chooseSamaanBol = 'Choose Samaan Bol if you want to say the items aloud and check the bill before the sale: voice billing works in Hindi, Bengali, Tamil, Telugu, Marathi, Kannada, Gujarati, Malayalam and English, including Hinglish. The same shop opens on Android, on iPhone and in a browser, and stock updates with the sale. Everyday billing, barcode billing and stock are free; voice billing and udhaar are in Premium at ₹499 a month or ₹3,999 a year per shop, and voice needs an internet connection.';

export const comparisons: Comparison[] = [
  {
    slug: 'vyapar-alternative',
    title: 'Vyapar alternative with voice billing — Samaan Bol compared',
    description: 'Vyapar and Samaan Bol side by side: platforms, free plan, prices, voice billing, e-way bills and stock, from each company’s own pages on 2 December 2026.',
    h1: 'Vyapar alternative with voice billing: Samaan Bol and Vyapar compared',
    cardTitle: 'Vyapar alternative',
    summary: 'Vyapar and Samaan Bol on platforms, free plan, prices, voice billing, e-way bills and stock.',
    verdict: {
      text: 'Choose Vyapar if you need e-invoices, e-way bills or a Windows or Mac app: its website lists all of them, and Samaan Bol’s public pages list none of them. Choose Samaan Bol if you want to say the bill aloud in one of nine languages and open the same shop on a phone and in a browser; voice billing is in Samaan Bol Premium, and the Vyapar pages we read do not mention voice billing.',
      from: ['V1'],
    },
    columns: ['vyapar', 'samaanbol'],
    tableCaption: 'Vyapar and Samaan Bol, from each company’s own public pages',
    choose: [
      {
        heading: 'Choose Vyapar if…',
        fact: {
          text: 'Choose Vyapar if you need e-invoices or e-way bills: its homepage lists “E-invoice & E-way Bill Creation”, and Samaan Bol’s public pages do not list either. Choose it too if you want an app installed on a computer, because Vyapar says it is “Available for Windows, MAC, Android & iOS” while Samaan Bol lists Android, iPhone and a browser. Vyapar also lists thermal printer integration, “WhatsApp Billing & Reminders” and “Work Without Internet”; Samaan Bol’s public pages do not list thermal printing or payment reminders, and its voice billing needs an internet connection.',
          from: ['V1', 'V3'],
        },
      },
      { heading: 'Choose Samaan Bol if…', fact: { text: `${chooseSamaanBol} The Vyapar pages we read do not mention voice billing.` } },
    ],
    faq: [
      {
        q: 'Is Vyapar free?',
        a: 'Vyapar’s site says “Lifetime Free Plan Available”. Its FAQ describes a lifetime free plan with basic features for mobile users and a free trial for desktop. The limits of the free plan are not stated on the pages we read. On 2 December 2026 its pricing page showed 1-year mobile plans at ₹699 (Silver) and ₹799 (Gold), and 1-year Desktop + Mobile plans at ₹4,399 (Silver) and ₹4,799 (Gold), each beside a higher struck-through price.',
        from: ['V3', 'V2'],
      },
      {
        q: 'Does Vyapar have voice billing?',
        a: 'The Vyapar pages we read on 2 December 2026 (its homepage, GST billing app page, features blog post and Google Play listing) do not mention voice billing. That is not the same as saying the app does not have it, so ask Vyapar if it matters to you. Samaan Bol has voice billing in Premium, in the phone app, and it needs an internet connection.',
        from: ['V1', 'V3', 'V4', 'V5'],
      },
      {
        q: 'Does Samaan Bol make e-way bills or e-invoices like Vyapar?',
        a: 'Samaan Bol’s public pages do not list e-invoices or e-way bills, and Samaan Bol does not file GST returns. Vyapar’s homepage lists “E-invoice & E-way Bill Creation”. If you need either, choose a product that lists it.',
        from: ['V1'],
      },
      {
        q: 'Does Vyapar work on a computer?',
        a: 'Vyapar’s homepage says it is “Available for Windows, MAC, Android & iOS”. Samaan Bol works on Android, on iPhone and in a browser at samaanbol.space/shop; a Windows or Mac app is not listed on Samaan Bol’s public pages.',
        from: ['V1'],
      },
      {
        q: 'What does Samaan Bol cost?',
        a: 'Everyday billing and stock are free. Premium, which adds voice billing, udhaar and full sales reports, is ₹499 a month or ₹3,999 a year per shop.',
      },
    ],
  },
  {
    slug: 'khatabook-alternative',
    title: 'Khatabook alternative with billing and stock — Samaan Bol compared',
    description: 'Khatabook and Samaan Bol side by side: ledger, reminders, billing, stock, voice and price, from each company’s own pages on 2 December 2026.',
    h1: 'Khatabook alternative with billing and stock: Samaan Bol and Khatabook compared',
    cardTitle: 'Khatabook alternative',
    summary: 'Khatabook and Samaan Bol on the customer ledger, reminders, billing, stock, voice and price.',
    verdict: {
      text: 'Choose Khatabook if a customer ledger with payment reminders is the main thing you need: its Google Play listing describes reminders by SMS and WhatsApp, and its homepage calls its apps free. Choose Samaan Bol if you want udhaar to come from a spoken, searched or scanned bill that also updates stock; in Samaan Bol, udhaar and voice billing are in Premium at ₹499 a month or ₹3,999 a year per shop.',
      from: ['K2', 'K1'],
    },
    columns: ['khatabook', 'samaanbol'],
    tableCaption: 'Khatabook and Samaan Bol, from each company’s own public pages',
    choose: [
      {
        heading: 'Choose Khatabook if…',
        fact: {
          text: 'Choose Khatabook if you mainly want to record who owes what and remind them: its Google Play listing describes a credit and debit ledger for each customer and payment reminders by SMS or WhatsApp, several at once. Samaan Bol’s public pages do not list payment reminders. Khatabook’s homepage says “5 Cr+ Businesses using our free apps”, while in Samaan Bol udhaar and customer balances are in the paid Premium plan. Khatabook’s listing also describes “10+ regional languages” and business loans of ₹10,000 to ₹5,00,000 through NBFC partners; Samaan Bol’s public pages do not list lending.',
          from: ['K2', 'K1'],
        },
      },
      { heading: 'Choose Samaan Bol if…', fact: { text: `${chooseSamaanBol} In Samaan Bol a credit sale stays attached to the customer and the bill.` } },
    ],
    faq: [
      {
        q: 'Does Khatabook have billing?',
        a: 'Khatabook’s Google Play listing says it can generate GST and non-GST invoices and share them on WhatsApp, and it lists stock monitoring, low-stock alerts and item-wise reports. Barcode scanning, e-invoices and e-way bills are not stated on the Khatabook pages we read on 2 December 2026.',
        from: ['K2'],
      },
      {
        q: 'Is Khatabook free?',
        a: 'Khatabook’s homepage says “5 Cr+ Businesses using our free apps”. Paid plans and prices are not stated on its homepage or its Google Play listing, as read on 2 December 2026.',
        from: ['K1', 'K2'],
      },
      {
        q: 'Does Khatabook have voice entry?',
        a: 'The Khatabook pages we read on 2 December 2026 (its homepage and Google Play listing) do not mention voice entry. That is not the same as saying the app does not have it. Samaan Bol has voice billing in Premium, in the phone app, and it needs an internet connection.',
        from: ['K1', 'K2'],
      },
      {
        q: 'Is udhaar free in Samaan Bol?',
        a: 'No. Udhaar and customer balances are in Samaan Bol Premium, which is ₹499 a month or ₹3,999 a year per shop. Everyday billing and stock are free.',
      },
      {
        q: 'Does Khatabook send payment reminders?',
        a: 'Yes. Its Google Play listing describes payment reminders by SMS or WhatsApp, including several at once, and its homepage lists “Auto Reminders”. Samaan Bol’s public pages do not list payment reminders.',
        from: ['K2', 'K1'],
      },
    ],
  },
  {
    slug: 'mybillbook-alternative',
    title: 'myBillBook alternative with voice billing — Samaan Bol compared',
    description: 'myBillBook and Samaan Bol side by side: platforms, trial, prices, voice billing, e-way bills and stock, from each company’s own pages on 2 December 2026.',
    h1: 'myBillBook alternative with voice billing: Samaan Bol and myBillBook compared',
    cardTitle: 'myBillBook alternative',
    summary: 'myBillBook and Samaan Bol on platforms, trial, prices, voice billing, e-way bills and stock.',
    verdict: {
      text: 'Choose myBillBook if you need e-invoicing, unlimited e-way bills or a desktop app: its pricing page lists e-invoicing and “E-Way Bills (Unlimited)” in Pro Max and a desktop app in Pro and Pro Max, and Samaan Bol’s public pages list none of them. Choose Samaan Bol if you want a free plan for everyday billing and stock, with voice billing in nine languages in Premium; myBillBook’s pricing page lists no free plan, and the myBillBook pages we read do not mention voice billing.',
      from: ['M2'],
    },
    columns: ['mybillbook', 'samaanbol'],
    tableCaption: 'myBillBook and Samaan Bol, from each company’s own public pages',
    choose: [
      {
        heading: 'Choose myBillBook if…',
        fact: {
          text: 'Choose myBillBook if you need e-invoicing or e-way bills: its pricing page lists e-invoicing and “E-Way Bills (Unlimited)” in the Pro Max plan, and Samaan Bol’s public pages do not list either. Choose it too if you want a desktop app, which its pricing page lists in Pro and Pro Max, or thermal prints, which its homepage lists. myBillBook also lists WhatsApp and SMS payment reminders, “batch tracking, expiry management” and multiple godowns; Samaan Bol’s public pages do not list payment reminders, expiry tracking or more than one stock location.',
          from: ['M2', 'M1', 'M3'],
        },
      },
      { heading: 'Choose Samaan Bol if…', fact: { text: `${chooseSamaanBol} The myBillBook pages we read do not mention voice billing.` } },
    ],
    faq: [
      {
        q: 'Is myBillBook free?',
        a: 'No free plan is listed on myBillBook’s pricing page, as read on 2 December 2026. Its pricing FAQ says first-time users can take a free trial by downloading the mobile app, its Google Play listing says “14-Day Free Trial”, and all plans carry a “7 days money back guarantee”.',
        from: ['M2', 'M3'],
      },
      {
        q: 'What does myBillBook cost?',
        a: 'On 2 December 2026 the yearly tab of myBillBook’s pricing page showed Plus at ₹3,490 a year (₹291/month, billed annually), Pro at ₹3,990 a year (₹333/month, billed annually) and Pro Max starting at ₹570/month billed annually, each beside a higher struck-through price. Its comparison page gives Plus at ₹349/month and Pro at ₹399/month when billed monthly. Its Google Play listing names a “Silver plan” at ₹399/year.',
        from: ['M2', 'M5', 'M3'],
      },
      {
        q: 'Does myBillBook have voice billing?',
        a: 'The myBillBook pages we read on 2 December 2026 (its homepage, pricing page, comparison page and Google Play listing) do not mention voice billing. That is not the same as saying the app does not have it, so ask myBillBook if it matters to you. Samaan Bol has voice billing in Premium, in the phone app, and it needs an internet connection.',
        from: ['M1', 'M2', 'M5', 'M3'],
      },
      {
        q: 'Does myBillBook work on a computer?',
        a: 'myBillBook’s homepage says it is “Available on PC, Web, Android & iOS”. On its pricing page the Plus plan covers Android, iOS and Web, and Pro and Pro Max add Desktop. Samaan Bol works on Android, on iPhone and in a browser.',
        from: ['M1', 'M2'],
      },
      {
        q: 'Which of the two has e-way bills?',
        a: 'myBillBook lists e-way bills as a feature, with “E-Way Bills (Unlimited)” in its Pro Max plan. Samaan Bol’s public pages do not list e-way bills, and Samaan Bol does not file GST returns.',
        from: ['M1', 'M2'],
      },
    ],
  },
  {
    slug: 'vyapar-vs-mybillbook-vs-khatabook',
    title: 'Vyapar vs myBillBook vs Khatabook — and where Samaan Bol fits',
    description: 'Vyapar, myBillBook and Khatabook compared on platforms, free plans, prices, GST and e-way bills, with Samaan Bol beside them. Facts checked 2 December 2026.',
    h1: 'Vyapar vs myBillBook vs Khatabook, and where Samaan Bol fits',
    cardTitle: 'Vyapar vs myBillBook vs Khatabook',
    summary: 'The three compared on platforms, free plans, prices, GST and e-way bills, with Samaan Bol beside them.',
    verdict: {
      text: 'Vyapar and myBillBook both list GST invoices, e-invoices, e-way bills, thermal printing and a desktop app, while Khatabook’s Google Play listing describes a credit ledger with payment reminders and its homepage calls its apps free. None of the pages we read for the three mentions voice billing; Samaan Bol has voice billing in nine languages in Premium, and its public pages do not list e-way bills or a desktop app.',
      from: ['V1', 'M1', 'M2', 'K2', 'K1'],
    },
    columns: ['vyapar', 'mybillbook', 'khatabook', 'samaanbol'],
    tableCaption: 'Vyapar, myBillBook, Khatabook and Samaan Bol, from each company’s own public pages',
    choose: [
      {
        heading: 'Choose Vyapar if…',
        fact: {
          text: 'Choose Vyapar if you want an installed Windows or Mac app together with a free mobile plan: its site says “Available for Windows, MAC, Android & iOS” and “Lifetime Free Plan Available”. It lists “E-invoice & E-way Bill Creation”, thermal printer integration and “Work Without Internet”.',
          from: ['V1', 'V3'],
        },
      },
      {
        heading: 'Choose myBillBook if…',
        fact: {
          text: 'Choose myBillBook if you want web access listed alongside the apps: its homepage says “Available on PC, Web, Android & iOS”. Its pricing page lists e-invoicing and “E-Way Bills (Unlimited)” in Pro Max, and its homepage lists “batch tracking, expiry management”. No free plan is listed on its pricing page.',
          from: ['M1', 'M2'],
        },
      },
      {
        heading: 'Choose Khatabook if…',
        fact: {
          text: 'Choose Khatabook if the customer ledger is the job: its Google Play listing describes a credit and debit ledger for each customer with payment reminders by SMS or WhatsApp, and its homepage says “5 Cr+ Businesses using our free apps”. Barcode scanning, e-invoices and e-way bills are not stated on the Khatabook pages we read.',
          from: ['K2', 'K1'],
        },
      },
      { heading: 'Choose Samaan Bol if…', fact: { text: `${chooseSamaanBol} None of the pages we read for the other three mentions voice billing.` } },
    ],
    faq: [
      {
        q: 'Which is free: Vyapar, myBillBook or Khatabook?',
        a: 'Vyapar’s site says “Lifetime Free Plan Available”, described in its FAQ as basic features for mobile users. Khatabook’s homepage says “5 Cr+ Businesses using our free apps”. myBillBook’s pricing page lists no free plan; its Google Play listing says “14-Day Free Trial”. Samaan Bol’s everyday billing and stock are free, and Premium is ₹499 a month or ₹3,999 a year per shop. All as read on 2 December 2026.',
        from: ['V3', 'K1', 'M2', 'M3'],
      },
      {
        q: 'Which of them has e-way bills?',
        a: 'Vyapar’s homepage lists “E-invoice & E-way Bill Creation”. myBillBook lists e-way bills as a feature, with “E-Way Bills (Unlimited)” in Pro Max. E-way bills are not stated on the Khatabook pages we read, and they are not listed on Samaan Bol’s public pages.',
        from: ['V1', 'M1', 'M2'],
      },
      {
        q: 'Which of them works on a computer?',
        a: 'Vyapar says “Available for Windows, MAC, Android & iOS”. myBillBook says “Available on PC, Web, Android & iOS”. Khatabook’s homepage shows “Khatabook on Desktop” with phone-number login. Samaan Bol opens in a browser at samaanbol.space/shop as well as on Android and iPhone.',
        from: ['V1', 'M1', 'K1'],
      },
      {
        q: 'Do Vyapar, myBillBook or Khatabook have voice billing?',
        a: 'None of the pages we read for the three on 2 December 2026 mentions voice billing. That is not the same as saying the apps do not have it. Samaan Bol has voice billing in Premium, in the phone app, in Hindi, Bengali, Tamil, Telugu, Marathi, Kannada, Gujarati, Malayalam and English, including Hinglish; it needs an internet connection.',
      },
      {
        q: 'What do Vyapar and myBillBook cost?',
        a: 'On 2 December 2026, Vyapar’s pricing page showed 1-year mobile plans at ₹699 (Silver) and ₹799 (Gold) and 1-year Desktop + Mobile plans at ₹4,399 (Silver) and ₹4,799 (Gold). myBillBook’s pricing page showed Plus at ₹3,490 a year and Pro at ₹3,990 a year on its yearly tab. Each price was shown beside a higher struck-through price. Paid plans are not stated on the Khatabook pages we read.',
        from: ['V2', 'M2'],
      },
    ],
  },
  {
    slug: 'voice-billing-apps-india',
    title: 'Voice billing apps in India compared — BillZap, Dukaan AI, Pilloo AI and more',
    description: 'Six voice billing apps for Indian shops compared on price, languages, platforms, GST and stock, from each company’s own pages on 2 December 2026.',
    h1: 'Voice billing apps in India compared',
    cardTitle: 'Voice billing apps in India',
    summary: 'BillZap, Dukaan AI, Total Bill, Pilloo AI, HisaabNow and Samaan Bol on price, languages, platforms, GST and stock.',
    verdict: {
      text: 'Which voice billing app fits depends on what else you need: BillZap says it is free and fully offline on one Android phone, Pilloo AI lists e-invoices and e-way bills by voice, HisaabNow lists a kitchen printer for restaurants, and Dukaan AI lists voice billing in a plan at ₹199 per 28 days plus GST. Samaan Bol lists Android, iPhone and a browser, with voice billing in nine languages in Premium at ₹499 a month or ₹3,999 a year per shop.',
      from: ['B1', 'P1', 'H1', 'D1'],
    },
    intro: {
      heading: 'The six apps in one paragraph',
      items: [
        { id: 'billzap', fact: { text: 'BillZap describes itself as “a free GST billing app built for Indian shops”; it is Android only and has voice billing in twelve languages.', from: ['B1'] } },
        { id: 'dukaanai', fact: { text: 'Dukaan AI describes itself on Google Play as “Fast GST Billing, Khata Book, Barcode POS & AI Inventory for Any Shop”; voice billing is in its AI Pro plan.', from: ['D2', 'D1'] } },
        { id: 'totalbill', fact: { text: 'Total Bill describes itself as a “Smart billing, inventory and ledger app for Indian shops and retailers”, with voice input for product names and quantities.', from: ['T1'] } },
        { id: 'pilloo', fact: { text: 'Pilloo AI describes itself on Google Play as “Voice-based billing & accounting made simple for small businesses”; its site lists invoices, e-invoices and e-way bills by voice in “12 languages”.', from: ['P2', 'P1'] } },
        { id: 'hisaabnow', fact: { text: 'HisaabNow describes itself as “POS billing software that tracks real profit, every day”; voice billing in Hindi and English is listed in its Pro plan.', from: ['H1'] } },
        { id: 'samaanbol', fact: { text: 'Samaan Bol is a voice billing app for small shops in India: you say the items in one of nine languages, check the bill, and choose cash, UPI or udhaar; voice billing is in Premium.' } },
      ],
    },
    columns: ['billzap', 'dukaanai', 'totalbill', 'pilloo', 'hisaabnow', 'samaanbol'],
    tableCaption: 'Six voice billing apps, from each company’s own public pages',
    choose: [
      {
        heading: 'Choose BillZap if…',
        fact: {
          text: 'Choose BillZap if you want a free app on one Android phone that works without internet: its site says “Free. No paid tier, no trial, no invoice limit” and describes it as fully offline, with data kept on the phone and no account. Its twelve languages include Punjabi, Odia and Urdu, which are not Samaan Bol voice choices.',
          from: ['B1'],
        },
      },
      {
        heading: 'Choose Dukaan AI if…',
        fact: {
          text: 'Choose Dukaan AI if you want voice billing at a lower listed price and billing that works with no internet: its site lists Dukaan AI Pro at ₹199 per 28 days plus GST (2 December 2026) and says billing, barcode scanning and khata entries work offline and sync on reconnect. It also lists Bluetooth thermal printers and expiry alerts, which Samaan Bol’s public pages do not list.',
          from: ['D1', 'D2'],
        },
      },
      {
        heading: 'Choose Total Bill if…',
        fact: {
          text: 'Choose Total Bill if you want an Android app that lists voice input together with barcode scanning and Bluetooth or USB thermal receipt printers. Its Google Play price is ₹0; its plans and prices are not stated on the pages we read.',
          from: ['T1'],
        },
      },
      {
        heading: 'Choose Pilloo AI if…',
        fact: {
          text: 'Choose Pilloo AI if you need e-invoices or e-way bills, or accounting beyond the bill: its site lists e-invoice generation through the IRP portal and e-way bills from an invoice, and its pages list bank reconciliation and balance sheet reports. Samaan Bol’s public pages list none of these.',
          from: ['P1', 'P2'],
        },
      },
      {
        heading: 'Choose HisaabNow if…',
        fact: {
          text: 'Choose HisaabNow if you run a restaurant, café or salon: its site lists a kitchen printer for restaurants, ingredient-level tracking for cafés and staff commission tracking. Samaan Bol can bill at a restaurant counter but does not support table orders or kitchen tickets.',
          from: ['H1'],
        },
      },
      { heading: 'Choose Samaan Bol if…', fact: { text: `${chooseSamaanBol} Samaan Bol is the app in this table that lists an iPhone app.` } },
    ],
    faq: [
      {
        q: 'Which billing app has voice billing in Hindi?',
        a: 'Five of the six state Hindi. BillZap lists Hindi among twelve languages. Dukaan AI’s Google Play listing names Hindi, English, Hinglish, Marathi, Gujarati and Bengali. Pilloo AI shows Hindi, English, Tamil and Telugu among “12 languages”. HisaabNow lists Hindi and English, including mixed Hinglish. Samaan Bol has Hindi and Hinglish among its voice choices. Total Bill’s pages do not state its voice languages.',
        from: ['B1', 'D2', 'P1', 'H1'],
      },
      {
        q: 'Is there a free voice billing app in India?',
        a: 'BillZap’s site says “Free. No paid tier, no trial, no invoice limit”. Total Bill’s Google Play price is ₹0, and its plans are not stated. In the others, voice is in a paid plan or the price is not stated: Dukaan AI Pro at ₹199 per 28 days plus GST with a 7-day trial, HisaabNow Pro at ₹499 a month with a 7-day trial, and Samaan Bol Premium at ₹499 a month or ₹3,999 a year with a 7-day trial for eligible new shops. Pilloo AI says “Try Pilloo Free Today!”; its plan prices are not stated. Prices as read on 2 December 2026.',
        from: ['B1', 'T1', 'D1', 'H1', 'P1'],
      },
      {
        q: 'Which voice billing app works on iPhone?',
        a: 'Samaan Bol is on the App Store, on Google Play and in a browser. BillZap’s FAQ says it is not on iPhone or computer. An iOS app is not stated on the pages we read for Dukaan AI, Total Bill, Pilloo AI or HisaabNow; HisaabNow describes itself as “Android (PWA) and desktop browser (King plan)”.',
        from: ['B1', 'H2'],
      },
      {
        q: 'Which of these apps say they work without internet?',
        a: 'BillZap describes itself as fully offline. Dukaan AI says billing, barcode scanning and khata entries work with no internet and sync on reconnect. HisaabNow says “Works offline · auto cloud sync”. Total Bill’s privacy page describes offline-first operation. Offline use is not stated on the Pilloo AI pages we read. Samaan Bol’s voice billing needs an internet connection.',
        from: ['B1', 'D1', 'H1', 'T2'],
      },
      {
        q: 'Which voice billing app makes e-way bills?',
        a: 'Pilloo AI’s site lists e-invoice generation and e-way bill generation from an invoice. BillZap’s Google Play listing states that it does not generate e-invoices or e-way bills. They are not stated on the pages we read for Dukaan AI, Total Bill or HisaabNow, and they are not listed on Samaan Bol’s public pages.',
        from: ['P1', 'B3'],
      },
    ],
  },
];

export const comparePath = (slug: string) => `/compare/${slug}`;
export const getComparison = (slug: string) => comparisons.find((item) => item.slug === slug)!;

export const hub = {
  path: '/compare',
  title: 'Billing apps for shops in India compared — Samaan Bol',
  description: 'Samaan Bol beside Vyapar, myBillBook, Khatabook and five voice billing apps. Facts from each company’s own pages, checked on 2 December 2026.',
  h1: 'Billing apps for shops in India, compared',
  lead: 'Five comparisons of Samaan Bol with other billing apps for Indian shops. Each one says who should pick the other product, and every fact about another company links to that company’s own page.',
  faq: [
    { q: 'Where do the facts on these pages come from?', a: 'Every statement about another company comes from that company’s own public pages: its website or its Google Play listing. Reviews, news and roundups are not used as sources. Each fact links to the page it came from. Statements about Samaan Bol come from this website’s own public pages.' },
    { q: 'What does “not stated on their public pages” mean?', a: 'It means the pages we read did not say it. It does not mean the product lacks the feature. If it matters to you, ask the company.' },
    { q: 'How current are the prices?', a: 'Every price is shown with its plan name, its period and the date it was read, which is 2 December 2026. Prices change, so check the company’s own pricing page before you pay.' },
    { q: 'A fact about our product is wrong. How do we get it corrected?', a: 'Write to us through the contact page with the page address and the correct information, and we will check it against your public page and correct it.' },
  ] as Faq[],
};
