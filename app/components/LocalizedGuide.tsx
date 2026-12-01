import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { JsonLd } from './JsonLd';
import { GuideToc } from './GuideToc';
import { GuideCard } from './GuideCard';
import { socialButtonsHtml } from '../content/socialIcons';
import { SubscriptionNav, SubscriptionFooter, AppDownloadLinks } from './SubscriptionChrome';
import { HomeEffects } from './HomeEffects';
import { LanguageSelectEffects } from './LanguageSelectEffects';
import { guideLocaleCodes, guides, guidesFor } from '../content/guides';
import { guideLocales } from '../content/guidesLocales';
import { guideKeys, localHref, type Block, type GuideSlug, type Section, type TranslatedLocale } from '../content/guidesLocales/types';
import { getLocaleMeta, type Locale } from '../i18n';
import { absoluteUrl, breadcrumbSchema, faqPageSchema, guideAuthor, organizationSchema } from '../seo';

const shotFiles = ['cart', 'payment', 'sale', 'stock'];

/** Renders **bold** and [text](href) inside translated copy. */
export function inline(text: string, locale: TranslatedLocale): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) out.push(text.slice(last, match.index));
    if (match[1] !== undefined) out.push(<strong key={match.index}>{match[1]}</strong>);
    else if (match[3].startsWith('/')) out.push(<Link key={match.index} href={localHref(locale, match[3])}>{match[2]}</Link>);
    else out.push(<a key={match.index} href={match[3]} rel="noopener">{match[2]}</a>);
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function BlockView({ block, locale, openShot }: { block: Block; locale: TranslatedLocale; openShot: string }) {
  if ('p' in block) return <p>{inline(block.p, locale)}</p>;
  if ('ol' in block) return <ol className="step-list">{block.ol.map((item) => <li key={item}>{inline(item, locale)}</li>)}</ol>;
  if ('ul' in block) return <ul className="guide-points">{block.ul.map((item) => <li key={item}>{inline(item, locale)}</li>)}</ul>;
  if ('table' in block) {
    const { caption, head, rows } = block.table;
    return <div className="guide-table"><table><caption>{caption}</caption>
      <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
      <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index}>{cell}</td>)}</tr>)}</tbody>
    </table></div>;
  }
  if ('shots' in block) return <div className="billing-demo-grid">{block.shots.map(({ title, alt, caption }, index) => <figure key={title}>
    <h3>{title}</h3>
    <a href={`/images/billing-demo/${shotFiles[index]}.png`} aria-label={openShot.replace('{title}', title)}>
      <Image src={`/images/billing-demo/${shotFiles[index]}.png`} alt={alt} width={792} height={1704} sizes="(max-width: 640px) 90vw, 360px" />
    </a>
    <figcaption>{caption}</figcaption>
  </figure>)}</div>;
  if ('apps' in block) return <AppDownloadLinks />;
  return <><p className="gd-follow">{block.social}</p><div dangerouslySetInnerHTML={{ __html: socialButtonsHtml() }} /></>;
}

function Sections({ sections, locale, openShot, row = false }: { sections: Section[]; locale: TranslatedLocale; openShot: string; row?: boolean }) {
  return <>{sections.map((section, index) => {
    const blocks = section.blocks.map((block, blockIndex) => <BlockView key={blockIndex} block={block} locale={locale} openShot={openShot} />);
    return <section key={index} className={row ? 'gd-row' : 'subscription-section'}>
      {section.h ? <h2>{section.h}</h2> : null}
      {row ? <div className="gd-body">{blocks}</div> : blocks}
    </section>;
  })}</>;
}

function Frame({ locale, path, kind, locales, children }: { locale: TranslatedLocale; path: string; kind: 'article' | 'hub' | 'about'; locales?: readonly Locale[]; children: ReactNode }) {
  return <>
    <SubscriptionNav locale={locale} page="home" path={path} locales={locales} />
    <main className={`subscription-main guide-main gd gd--${kind}`} lang={getLocaleMeta(locale).hreflang}>{children}</main>
    <SubscriptionFooter locale={locale} page="home" />
    <HomeEffects />
    <LanguageSelectEffects />
  </>;
}

export function LocalizedGuide({ locale, slug }: { locale: TranslatedLocale; slug: GuideSlug }) {
  const all = guideLocales[locale];
  // The route only builds guides that exist in this language.
  const copy = all[guideKeys[slug]]!;
  const { common } = all;
  const path = `/guides/${slug}`;
  const guide = guides.find((item) => item.path === path)!;
  const { hreflang } = getLocaleMeta(locale);
  const url = absoluteUrl(`/${locale}${path}`);
  const date = new Date(`${guide.modified}T00:00:00Z`).toLocaleDateString(hreflang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const others = guidesFor(locale).map((item) => item.path.replace('/guides/', '') as GuideSlug).filter((item) => item !== slug);
  return <Frame locale={locale} path={path} kind="article" locales={guideLocaleCodes(path)}>
    <JsonLd data={[organizationSchema, {
      '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`,
      headline: copy.title, description: copy.description, inLanguage: hreflang, mainEntityOfPage: url,
      author: guideAuthor,
      publisher: { '@id': absoluteUrl('/#organization') }, datePublished: guide.published, dateModified: guide.modified,
    }, breadcrumbSchema([['Samaan Bol', `/${locale}`], [common.guides, `/${locale}/guides`], [copy.title, `/${locale}${path}`]]), faqPageSchema(copy.faq)]} />
    <article>
      <header className="gd-hero">
        <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href={`/${locale}`}>Samaan Bol</Link><i>/</i><Link href={`/${locale}/guides`}>{common.guides}</Link><i>/</i><span>{copy.title}</span></nav>
        <p className="section-label">{common.guides}</p>
        <h1>{copy.title}</h1>
        <p className="gd-lead">{copy.lead}</p>
        <p className="gd-meta"><span>{inline(common.byline.replace('{date}', date), locale)}</span></p>
      </header>
      <div className="gd-layout">
        <GuideToc label={copy.title} />
        <div className="gd-prose" data-guide-body>
          <Sections sections={copy.sections} locale={locale} openShot={common.openShot} />
          <section className="subscription-section gd-faq">
            <h2>{copy.faqHeading}</h2>
            <div className="faq-list">{copy.faq.map(({ q, a }) => <details key={q} open><summary>{q}</summary><p>{a}</p></details>)}</div>
          </section>
          <section className="subscription-section gd-cta">
            <h2>{common.tryHeading}</h2>
            <p>{inline(common.tryText, locale)}</p>
            <AppDownloadLinks />
          </section>
          <section className="subscription-section gd-more">
            <h2>{common.moreGuides}</h2>
            <div className="gd-cards">{others.map((item) => <GuideCard key={item} href={`/${locale}/guides/${item}`} slug={item} title={all[guideKeys[item]]!.title} summary={all[guideKeys[item]]!.summary} />)}</div>
          </section>
          <p className="gd-meta gd-author"><span>{common.authorLine}</span><span><Link href={`/${locale}/about`}>{common.about}</Link></span></p>
        </div>
      </div>
    </article>
  </Frame>;
}

export function LocalizedGuidesHub({ locale }: { locale: TranslatedLocale }) {
  const all = guideLocales[locale];
  const { common } = all;
  const slugs = guidesFor(locale).map((guide) => guide.path.replace('/guides/', '') as GuideSlug);
  return <Frame locale={locale} path="/guides" kind="hub">
    <JsonLd data={[organizationSchema, breadcrumbSchema([['Samaan Bol', `/${locale}`], [common.guides, `/${locale}/guides`]]), {
      '@context': 'https://schema.org', '@type': 'ItemList', name: common.hubH1, inLanguage: getLocaleMeta(locale).hreflang,
      itemListElement: slugs.map((slug, index) => ({ '@type': 'ListItem', position: index + 1, name: all[guideKeys[slug]]!.title, url: absoluteUrl(`/${locale}/guides/${slug}`) })),
    }]} />
    <header className="gd-hero">
      <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href={`/${locale}`}>Samaan Bol</Link><i>/</i><span>{common.guides}</span></nav>
      <p className="section-label">{common.guides}</p>
      <h1>{common.hubH1}</h1>
      <p className="gd-lead">{common.hubLead}</p>
    </header>
    <div className="gd-cards">{slugs.map((slug) => <GuideCard key={slug} href={`/${locale}/guides/${slug}`} slug={slug} title={all[guideKeys[slug]]!.title} summary={all[guideKeys[slug]]!.summary} />)}</div>
  </Frame>;
}

export function LocalizedAbout({ locale }: { locale: TranslatedLocale }) {
  const { about, common } = guideLocales[locale];
  const url = absoluteUrl(`/${locale}/about`);
  return <Frame locale={locale} path="/about" kind="about">
    <JsonLd data={[organizationSchema, breadcrumbSchema([['Samaan Bol', `/${locale}`], [common.about, `/${locale}/about`]]), {
      '@context': 'https://schema.org', '@type': 'AboutPage', '@id': `${url}#page`, url,
      name: about.title, description: about.description, inLanguage: getLocaleMeta(locale).hreflang, about: { '@id': absoluteUrl('/#organization') },
    }]} />
    <article>
      <header className="gd-hero">
        <nav aria-label="Breadcrumb" className="gd-crumbs"><Link href={`/${locale}`}>Samaan Bol</Link><i>/</i><span>{common.about}</span></nav>
        <p className="section-label">{common.about}</p>
        <h1>{about.h1}</h1>
        <p className="gd-lead">{about.lead}</p>
      </header>
      <Sections sections={about.sections} locale={locale} openShot={common.openShot} row />
    </article>
  </Frame>;
}
