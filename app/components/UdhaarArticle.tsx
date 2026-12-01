import webAppCopy from '../content/webAppCopy.json';
import Link from 'next/link';
import { AppDownloadLinks } from './SubscriptionChrome';
import { GuideAuthorLine } from './GuideArticle';
import { GuideCard } from './GuideCard';
import { GuideToc } from './GuideToc';
import { JsonLd } from './JsonLd';
import { inline } from './LocalizedGuide';
import { guidesFor } from '../content/guides';
import { guideLocales } from '../content/guidesLocales';
import { guideKeys, type GuideSlug } from '../content/guidesLocales/types';
import { getUdhaarCopy, udhaarDates } from '../content/udhaarPage';
import { getLocaleMeta, localizedPath, webAppHref, type Locale } from '../i18n';
import { absoluteUrl, breadcrumbSchema, company, faqPageSchema, guideAuthor, organizationSchema } from '../seo';

/** The guides a reader of the udhaar page is most likely to want next, in this order. */
const relatedGuides: GuideSlug[] = ['how-to-send-a-bill-on-whatsapp', 'how-to-make-a-bill-on-your-phone', 'voice-billing-for-kirana', 'how-to-choose-a-billing-app-for-your-shop'];

/** The udhaar page, in the same frame as a guide: opening, contents rail, sections, questions, closing card and guides. */
export function UdhaarArticle({ locale }: { locale: Locale }) {
  const copy = getUdhaarCopy(locale);
  const translated = locale === 'en' ? null : guideLocales[locale];
  const { hreflang } = getLocaleMeta(locale);
  const home = localizedPath(locale, 'home');
  const path = localizedPath(locale, 'udhaar');
  const pricingHref = localizedPath(locale, 'pricing');
  const url = absoluteUrl(path);
  const date = new Date(`${udhaarDates.modified}T00:00:00Z`).toLocaleDateString(locale === 'en' ? 'en-GB' : hreflang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  // Only the guides published in this language.
  const guides = relatedGuides.flatMap((slug) => {
    const guide = guidesFor(locale).find((item) => item.path === `/guides/${slug}`);
    if (!guide) return [];
    const text = translated?.[guideKeys[slug]] ?? guide;
    return [{ slug, href: locale === 'en' ? guide.path : `/${locale}${guide.path}`, title: text.title, summary: text.summary }];
  });

  return (
    <main className="subscription-main guide-main gd gd--article gd--udhaar" lang={hreflang}>
      <JsonLd data={[organizationSchema, {
        '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`,
        headline: copy.h1, description: copy.description, inLanguage: hreflang, mainEntityOfPage: url,
        author: guideAuthor,
        publisher: { '@id': absoluteUrl('/#organization') }, datePublished: udhaarDates.published, dateModified: udhaarDates.modified,
      }, breadcrumbSchema([['Samaan Bol', home], [copy.navLabel, path]]), faqPageSchema(copy.faq)]} />
      <article>
        <header className="gd-hero">
          <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href={home}>Samaan Bol</Link><i>/</i><span>{copy.navLabel}</span></nav>
          <p className="section-label">{copy.navLabel}</p>
          <h1>{copy.h1}</h1>
          <p className="gd-lead">{copy.lead}</p>
          <p className="gd-meta">{translated
            ? <span>{inline(translated.common.byline.replace('{date}', date), locale as Exclude<Locale, 'en'>)}</span>
            : <><span>By <Link href="/about">{company.name}</Link></span><span>Updated {date}</span></>}</p>
          <div className="gd-actions">
            <Link className="gd-action" href="/shop">{copy.openShop}</Link>
            <Link className="gd-action gd-action--quiet" href={pricingHref}>{copy.pricing}</Link>
          </div>
        </header>
        <div className="gd-layout">
          <GuideToc label={copy.h1} />
          <div className="gd-prose" data-guide-body>
            <section className="subscription-section">
              <h2>{copy.stepsHeading}</h2>
              <ol className="step-list">{copy.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            </section>
            <section className="subscription-section">
              <h2>{copy.nameHeading}</h2>
              <p>{copy.nameBody}</p>
            </section>
            <section className="subscription-section">
              <h2>{copy.premiumHeading}</h2>
              <ul className="guide-points">{copy.premiumPoints.map((point) => <li key={point}>{point}</li>)}</ul>
            </section>
            <section className="subscription-section">
              <h2>{copy.notHeading}</h2>
              <ul className="guide-points">{copy.notPoints.map((point) => <li key={point}>{point}</li>)}</ul>
              <p><Link href={webAppHref(locale)}>{webAppCopy[locale].label}</Link></p>
            </section>
            <section className="subscription-section gd-faq">
              <h2>{copy.faqHeading}</h2>
              <div className="faq-list">{copy.faq.map((item) => <details key={item.q} open><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
            </section>
            <section className="subscription-section gd-cta">
              <h2>{translated ? translated.common.tryHeading : 'Try it with your own products'}</h2>
              {translated
                ? <p>{inline(translated.common.tryText, locale as Exclude<Locale, 'en'>)}</p>
                : <p>Samaan Bol is free to download. Start with a few familiar products and check the bills and stock yourself before relying on it at a busy counter. <Link href="/pricing">See what is in Free and Premium</Link>.</p>}
              <AppDownloadLinks />
            </section>
            <section className="subscription-section gd-more">
              <h2>{translated ? translated.common.moreGuides : 'Guides that go with udhaar'}</h2>
              <div className="gd-cards">{guides.map((guide) => <GuideCard key={guide.slug} {...guide} />)}</div>
            </section>
            {translated
              ? <p className="gd-meta gd-author"><span>{translated.common.authorLine}</span><span><Link href={`/${locale}/about`}>{translated.common.about}</Link></span></p>
              : <GuideAuthorLine />}
          </div>
        </div>
      </article>
    </main>
  );
}
