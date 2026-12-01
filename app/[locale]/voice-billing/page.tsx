import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { shopPageMetadata, VoiceBillingPage } from '../../components/ShopPages';
import { hasShopPages, shopLocales, voicePagePath, type ShopLocale } from '../../content/shopPages/slugs';
import { isLocale } from '../../i18n';

type Props = { params: Promise<{ locale: string }> };

// Only the languages this page is written in exist; any other language is a 404, not an English page.
export const dynamicParams = false;

export function generateStaticParams() {
  return shopLocales.filter((locale) => locale !== 'en').map((locale) => ({ locale }));
}

function resolve(locale: string) {
  if (!isLocale(locale) || locale === 'en' || !hasShopPages(locale)) notFound();
  return locale as ShopLocale;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return shopPageMetadata(resolve((await params).locale), voicePagePath);
}

export default async function LocalizedVoiceBilling({ params }: Props) {
  return <VoiceBillingPage locale={resolve((await params).locale)} />;
}
