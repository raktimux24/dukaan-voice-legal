import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocalizedGuide } from '../../../components/LocalizedGuide';
import { guideLocales } from '../../../content/guidesLocales';
import { guideKeys, type GuideSlug, type TranslatedLocale } from '../../../content/guidesLocales/types';
import { isLocale, pathLanguageAlternates, translatedLocales } from '../../../i18n';
import { pageMetadata } from '../../../seo';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return translatedLocales.flatMap((locale) => Object.keys(guideKeys).map((slug) => ({ locale: locale.code, slug })));
}

function resolve(locale: string, slug: string) {
  if (!isLocale(locale) || locale === 'en' || !(slug in guideKeys)) notFound();
  return { locale: locale as TranslatedLocale, slug: slug as GuideSlug };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const raw = await params;
  const { locale, slug } = resolve(raw.locale, raw.slug);
  const copy = guideLocales[locale][guideKeys[slug]];
  const path = `/guides/${slug}`;
  return pageMetadata({ title: `${copy.title} — Samaan Bol`, description: copy.description, path: `/${locale}${path}`, locale, languages: pathLanguageAlternates(path) });
}

export default async function LocalizedGuidePage({ params }: Props) {
  const raw = await params;
  const { locale, slug } = resolve(raw.locale, raw.slug);
  return <LocalizedGuide locale={locale} slug={slug} />;
}
