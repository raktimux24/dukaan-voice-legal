import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocalizedGuidesHub } from '../../components/LocalizedGuide';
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
  const { common } = guideLocales[locale];
  return pageMetadata({ title: common.hubTitle, description: common.hubDescription, path: `/${locale}/guides`, locale, languages: pathLanguageAlternates('/guides') });
}

export default async function LocalizedGuidesPage({ params }: Props) {
  return <LocalizedGuidesHub locale={resolve((await params).locale)} />;
}
