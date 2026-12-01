import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocalizedAbout } from '../../components/LocalizedGuide';
import { guideLocales } from '../../content/guidesLocales';
import type { TranslatedLocale } from '../../content/guidesLocales/types';
import { isLocale, pathLanguageAlternates, translatedLocales } from '../../i18n';
import { pageMetadata } from '../../seo';

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return translatedLocales.map((locale) => ({ locale: locale.code }));
}

function resolve(locale: string) {
  if (!isLocale(locale) || locale === 'en') notFound();
  return locale as TranslatedLocale;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = resolve((await params).locale);
  const { about } = guideLocales[locale];
  return pageMetadata({ title: about.title, description: about.description, path: `/${locale}/about`, locale, languages: pathLanguageAlternates('/about') });
}

export default async function LocalizedAboutPage({ params }: Props) {
  return <LocalizedAbout locale={resolve((await params).locale)} />;
}
