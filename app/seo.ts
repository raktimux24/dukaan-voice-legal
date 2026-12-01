import type { Metadata } from 'next';
import { getLocaleSeo } from './content/localeSeo';
import { defaultLocale, getLocaleMeta, localizedLanguageAlternates, type Locale, type PageKind } from './i18n';

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://samaanbol.space';

export const appStoreUrl = 'https://apps.apple.com/in/app/samaan-bol/id6759739444';
export const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.samaan.bol';
/** The company that makes Samaan Bol. */
export const company = { name: 'Karao Digital', url: 'https://karaodigital.com' };
/** Every guide is credited to the company, never to the product or a person. */
export const guideAuthor = { '@type': 'Organization', name: company.name, url: company.url } as const;
/** Samaan Bol's own public profiles, shown in the footer and listed as sameAs. */
export const socialProfiles = [
  { name: 'Instagram', url: 'https://www.instagram.com/samaan_bol/' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61594443663292' },
  { name: 'YouTube', url: 'https://www.youtube.com/@Samaan-BolVoicePOS' },
] as const;

export const supportEmailAddress = 'samaan-bol@outlook.com';
/** Support phone line, as shown to people and as a tel: target. */
export const supportPhone = { display: '+91 88678 68882', tel: '+918867868882' };
export const businessAddress = {
  street: '3/1, 1st Main, Mahadevpura, Outer Ring Road',
  locality: 'Bengaluru',
  region: 'Karnataka',
  postalCode: '560048',
};

export const seoKeywords = [
  'voice billing app for shops',
  'shop billing app India',
  'billing app for small shops',
  'voice billing app kirana',
  'kirana billing app',
  'kirana voice billing',
  'speak the bill',
  'Hindi Hinglish billing',
  'bol ke bill',
  'kirana store billing app',
  'dukaan billing app',
  'kirana billing on a laptop',
  'udhaar app for kirana',
  'Samaan Bol',
];

export const defaultDescription =
  'Voice billing, stock and customer dues for Indian shops. Import records, manage purchasing and review cash. GST tools depend on your shop setup.';

export const defaultTitle = 'Samaan Bol — Voice billing app for shops in India';

export const defaultOpenGraphImage = '/opengraph-image';

export function absoluteUrl(path = '/') {
  const url = new URL(path || '/', siteUrl);
  if (url.pathname === '/' && url.search === '' && url.hash === '') {
    return url.origin;
  }
  return url.toString();
}

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingSiteVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

export function pageMetadata({
  title,
  description = defaultDescription,
  path = '/',
  page = 'home',
  locale = defaultLocale,
  keywords = seoKeywords,
  noIndex = false,
  languageAlternates = true,
  languages,
}: {
  title: string;
  description?: string;
  path?: string;
  page?: PageKind;
  locale?: Locale;
  keywords?: string[];
  noIndex?: boolean;
  languageAlternates?: boolean;
  languages?: Record<string, string>;
}): Metadata {
  const localeMeta = getLocaleMeta(locale);

  const verification: Metadata['verification'] = {};
  if (googleSiteVerification) verification.google = googleSiteVerification;
  if (bingSiteVerification) verification.other = { 'msvalidate.01': bingSiteVerification };
  const hasVerification = Object.keys(verification).length > 0;

  return {
    title,
    description,
    keywords,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: path,
      ...(languageAlternates ? { languages: languages ?? localizedLanguageAlternates(page) } : {}),
    },
    ...(hasVerification ? { verification } : {}),
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: 'Samaan Bol',
      locale: localeMeta.ogLocale,
      type: 'website',
      images: [
        {
          url: defaultOpenGraphImage,
          width: 1200,
          height: 630,
          alt: 'Shop counter billing — cash, UPI, udhaar',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [defaultOpenGraphImage],
    },
    appleWebApp: {
      title: 'Samaan Bol',
      capable: true,
      statusBarStyle: 'black-translucent',
    },
  };
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': absoluteUrl('/#organization'),
  name: 'Samaan Bol',
  alternateName: ['SamaanBol', 'समान बोल'],
  url: siteUrl,
  logo: absoluteUrl('/logo1.svg'),
  image: absoluteUrl('/opengraph-image'),
  description: 'Samaan Bol makes a voice billing, stock and customer dues app for small shops in India.',
  email: supportEmailAddress,
  telephone: supportPhone.tel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: businessAddress.street,
    addressLocality: businessAddress.locality,
    postalCode: businessAddress.postalCode,
    addressRegion: businessAddress.region,
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: supportEmailAddress,
    telephone: supportPhone.tel,
    url: absoluteUrl('/contact'),
    areaServed: 'IN',
  },
  areaServed: { '@type': 'Country', name: 'India' },
  parentOrganization: { '@type': 'Organization', name: company.name, url: company.url },
  sameAs: [...socialProfiles.map((profile) => profile.url), appStoreUrl, playStoreUrl],
};

export function breadcrumbSchema(trail: Array<[name: string, path: string]>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

export const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': ['SoftwareApplication', 'MobileApplication', 'WebApplication'],
  name: 'Samaan Bol',
  '@id': absoluteUrl('/#application'),
  publisher: { '@id': absoluteUrl('/#organization') },
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'iOS, Android, Web',
  url: siteUrl,
  downloadUrl: [appStoreUrl, playStoreUrl],
  installUrl: [appStoreUrl, playStoreUrl],
  offers: {
    '@type': 'Offer',
    name: 'Free app download; Premium features sold separately',
    price: '0',
    priceCurrency: 'INR',
    url: appStoreUrl,
    availability: 'https://schema.org/InStock',
  },
  description: defaultDescription,
  featureList: [
    'Say what they took',
    'Cash / UPI QR / udhaar',
    'WhatsApp bill',
    "Today's cash and UPI totals",
    'Stock updates with the bill',
    'The same shop in the browser: sell, stock, bills, and billing',
    'Eligible owners can receive a one-time Premium trial; duration and access depend on the current offer',
    'Review Excel or CSV product and contact imports and opening balances',
    'Prepare purchase orders and record received stock',
    'Record expenses and compare counted cash with expected cash',
    'Prepare estimates and review eligible conversion to a bill',
    'Voice: eight Indian languages and English, including Hinglish',
    'Website reading: eleven languages; Punjabi and Odia are not voice choices',
    'GST settings, product tax profiles, billing and purchase records, and review exports; no return filing',
  ],
  audience: {
    '@type': 'Audience',
    audienceType: 'Owners of small shops in India: general and kirana stores, food, fashion, electronics, stationery, medical and hardware shops, and service counters',
  },
  areaServed: {
    '@type': 'Country',
    name: 'India',
  },
  inLanguage: ['en-IN', 'hi-IN', 'bn-IN', 'ta-IN', 'te-IN', 'mr-IN', 'kn-IN', 'gu-IN', 'ml-IN'],
};

export function softwareApplicationSchemaFor(locale: Locale = defaultLocale) {
  const seo = getLocaleSeo(locale);
  if (!seo) return softwareApplicationSchema;
  return {
    ...softwareApplicationSchema,
    description: seo.description,
    featureList: seo.featureList,
    inLanguage: softwareApplicationSchema.inLanguage,
  };
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Samaan Bol',
  url: siteUrl,
  inLanguage: 'en-IN',
  description: defaultDescription,
};

export function websiteSchemaFor(locale: Locale = defaultLocale) {
  const seo = getLocaleSeo(locale);
  return {
    ...websiteSchema,
    inLanguage: getLocaleMeta(locale).hreflang,
    description: seo?.websiteDescription ?? seo?.description ?? defaultDescription,
  };
}

export const pricingOfferSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Samaan Bol Premium',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'iOS, Android, Web',
  url: absoluteUrl('/pricing'),
  downloadUrl: appStoreUrl,
  offers: [
    {
      '@type': 'Offer',
      name: 'Premium — Monthly',
      price: '499',
      priceSpecification: { '@type': 'UnitPriceSpecification', price: '499', priceCurrency: 'INR', billingDuration: 'P1M' },
      priceCurrency: 'INR',
      url: absoluteUrl('/pricing'),
    },
    {
      '@type': 'Offer',
      name: 'Premium — Annual',
      price: '3999',
      priceSpecification: { '@type': 'UnitPriceSpecification', price: '3999', priceCurrency: 'INR', billingDuration: 'P1Y' },
      priceCurrency: 'INR',
      url: absoluteUrl('/pricing'),
    },
  ],
};

export function faqPageSchema(faq: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    })),
  };
}
