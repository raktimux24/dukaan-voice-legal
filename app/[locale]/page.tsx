import { createHash } from 'node:crypto';
import { productAnswers } from '../content/productAnswers';
import { faqPageSchema } from '../seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomeEffects } from '../components/HomeEffects';
import { JsonLd } from '../components/JsonLd';
import { LanguageSelectEffects } from '../components/LanguageSelectEffects';
import { getLocalizedHtml } from '../content/localized';
import { getLocale, getLocaleMeta, isLocale, translatedLocales, type Locale } from '../i18n';
import { getLocaleSeo } from '../content/localeSeo';
import { defaultDescription, defaultTitle, organizationSchema, pageMetadata, softwareApplicationSchemaFor, websiteSchemaFor } from '../seo';

type LocaleParams = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return translatedLocales.map((locale) => ({ locale: locale.code }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale) || locale === 'en') notFound();

  const resolved = getLocale(locale);
  const localeSeo = getLocaleSeo(resolved);

  return pageMetadata({
    title: localeSeo?.title ?? defaultTitle,
    description: localeSeo?.metaDescription ?? defaultDescription,
    path: `/${locale}`,
    page: 'home',
    locale: resolved,
  });
}

export default async function LocalizedHomePage({ params }: LocaleParams) {
  const { locale: paramLocale } = await params;
  if (!isLocale(paramLocale) || paramLocale === 'en') notFound();

  const locale = getLocale(paramLocale);
  const localeMeta = getLocaleMeta(locale);

  const html = getLocalizedHtml('home', locale as Locale);
  // Raw HTML can be replaced while client effects survive a refresh. Remount
  // their listeners and observers whenever the rendered content changes.
  const contentRevision = createHash('sha256').update(html).digest('hex');

  return (
    <>
      <JsonLd data={[organizationSchema, websiteSchemaFor(locale), softwareApplicationSchemaFor(locale), ...(productAnswers(locale).length ? [faqPageSchema(productAnswers(locale))] : [])]} />
      <div lang={localeMeta.hreflang} dangerouslySetInnerHTML={{ __html: html }} />
      <HomeEffects key={contentRevision} />
      <LanguageSelectEffects key={`language-${contentRevision}`} />
    </>
  );
}
