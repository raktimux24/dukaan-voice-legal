import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { shopPageMetadata, ShopsHubPage } from '../../components/ShopPages';
import { hasShopPages, shopHubPath, shopLocales, type ShopLocale } from '../../content/shopPages/slugs';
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
  return shopPageMetadata(resolve((await params).locale), shopHubPath);
}

export default async function LocalizedShopTypes({ params }: Props) {
  return <ShopsHubPage locale={resolve((await params).locale)} />;
}
