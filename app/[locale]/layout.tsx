import type { Metadata } from 'next';
import { RootShell } from '../components/RootShell';
import { getLocaleMeta, isLocale, translatedLocales } from '../i18n';
import { defaultDescription, defaultTitle, pageMetadata } from '../seo';

export const metadata: Metadata = pageMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: '/',
});

export function generateStaticParams() {
  return translatedLocales.map((locale) => ({ locale: locale.code }));
}

/** Root layout for translated routes. An unknown first segment still gets a valid document for the 404 page. */
export default async function LocaleRootLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  return <RootShell lang={getLocaleMeta(isLocale(locale) ? locale : 'en').hreflang}>{children}</RootShell>;
}
