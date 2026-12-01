import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocalizedGuide } from '../../../components/LocalizedGuide';
import { guideLocales } from '../../../content/guidesLocales';
import { guideKeys, type GuideSlug, type TranslatedLocale } from '../../../content/guidesLocales/types';
import { guideLanguageAlternates, guidesFor } from '../../../content/guides';
import { isLocale, translatedLocales } from '../../../i18n';
import { pageMetadata } from '../../../seo';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  // Only the guides that exist in each language; any other address is a 404.
  return translatedLocales.flatMap((locale) => guidesFor(locale.code).map((guide) => ({ locale: locale.code, slug: guide.path.replace('/guides/', '') })));
}

function resolve(locale: string, slug: string) {
  if (!isLocale(locale) || locale === 'en' || !(slug in guideKeys) || !guideLocales[locale][guideKeys[slug as GuideSlug]]) notFound();
  return { locale: locale as TranslatedLocale, slug: slug as GuideSlug };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const raw = await params;
  const { locale, slug } = resolve(raw.locale, raw.slug);
  const copy = guideLocales[locale][guideKeys[slug]]!;
  const path = `/guides/${slug}`;
  return pageMetadata({ title: `${copy.title} — Samaan Bol`, description: copy.description, path: `/${locale}${path}`, locale, languages: guideLanguageAlternates(path) });
}

export default async function LocalizedGuidePage({ params }: Props) {
  const raw = await params;
  const { locale, slug } = resolve(raw.locale, raw.slug);
  return <LocalizedGuide locale={locale} slug={slug} />;
}
