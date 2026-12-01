import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { shopPageMetadata, ShopTypePage } from '../../../components/ShopPages';
import { hasShopPages, shopHubPath, shopLocales, shopSlugs, type ShopLocale, type ShopSlug } from '../../../content/shopPages/slugs';
import { isLocale } from '../../../i18n';

type Props = { params: Promise<{ locale: string; slug: string }> };

// Only the languages these pages are written in exist; any other language is a 404, not an English page.
export const dynamicParams = false;

export function generateStaticParams() {
  return shopLocales.filter((locale) => locale !== 'en').flatMap((locale) => shopSlugs.map((slug) => ({ locale, slug })));
}

function resolve(locale: string, slug: string) {
  if (!isLocale(locale) || locale === 'en' || !hasShopPages(locale) || !(shopSlugs as readonly string[]).includes(slug)) notFound();
  return { locale: locale as ShopLocale, slug: slug as ShopSlug };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const raw = await params;
  const { locale, slug } = resolve(raw.locale, raw.slug);
  return shopPageMetadata(locale, `${shopHubPath}/${slug}`);
}

export default async function LocalizedShopType({ params }: Props) {
  const raw = await params;
  return <ShopTypePage {...resolve(raw.locale, raw.slug)} />;
}
