import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { JsonLd } from './JsonLd';
import { SubscriptionNav, SubscriptionFooter, AppDownloadLinks } from './SubscriptionChrome';
import { HomeEffects } from './HomeEffects';
import { LanguageSelectEffects } from './LanguageSelectEffects';
import { guides } from '../content/guides';
import { guideLocales } from '../content/guidesLocales';
import { guideKeys, localHref, type Block, type GuideSlug, type Section, type TranslatedLocale } from '../content/guidesLocales/types';
import { getLocaleMeta } from '../i18n';
import { absoluteUrl, breadcrumbSchema, businessAddress, faqPageSchema, organizationSchema, socialProfiles } from '../seo';

const shotFiles = ['cart', 'payment', 'sale', 'stock'];

/** Renders **bold** and [text](href) inside translated copy. */
function inline(text: string, locale: TranslatedLocale): ReactNode[] {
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
  if ('address' in block) return <p>{businessAddress.street}, {businessAddress.locality} {businessAddress.postalCode}, {businessAddress.region}, India</p>;
  return <p>{block.social} {socialProfiles.map((profile, index) => <span key={profile.url}>{index ? ' · ' : ''}<a href={profile.url} rel="noopener">{profile.name}</a></span>)}</p>;
}

function Sections({ sections, locale, openShot }: { sections: Section[]; locale: TranslatedLocale; openShot: string }) {
  return <>{sections.map((section, index) => <section key={index} className="subscription-section">
    {section.h ? <h2>{section.h}</h2> : null}
    {section.blocks.map((block, blockIndex) => <BlockView key={blockIndex} block={block} locale={locale} openShot={openShot} />)}
  </section>)}</>;
}

function Frame({ locale, path, children }: { locale: TranslatedLocale; path: string; children: ReactNode }) {
  return <>
    <SubscriptionNav locale={locale} page="home" path={path} />
    <main className="subscription-main guide-main" lang={getLocaleMeta(locale).hreflang}>{children}</main>
    <SubscriptionFooter locale={locale} page="home" />
    <HomeEffects />
    <LanguageSelectEffects />
  </>;
}

export function LocalizedGuide({ locale, slug }: { locale: TranslatedLocale; slug: GuideSlug }) {
  const all = guideLocales[locale];
  const copy = all[guideKeys[slug]];
  const { common } = all;
  const path = `/guides/${slug}`;
  const guide = guides.find((item) => item.path === path)!;
  const { hreflang } = getLocaleMeta(locale);
  const url = absoluteUrl(`/${locale}${path}`);
  const date = new Date(`${guide.modified}T00:00:00Z`).toLocaleDateString(hreflang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const others = (Object.keys(guideKeys) as GuideSlug[]).filter((item) => item !== slug);
  return <Frame locale={locale} path={path}>
    <JsonLd data={[organizationSchema, {
      '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`,
      headline: copy.title, description: copy.description, inLanguage: hreflang, mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'Samaan Bol', url: absoluteUrl(`/${locale}/about`) },
      publisher: { '@id': absoluteUrl('/#organization') }, datePublished: guide.published, dateModified: guide.modified,
    }, breadcrumbSchema([['Samaan Bol', `/${locale}`], [common.guides, `/${locale}/guides`], [copy.title, `/${locale}${path}`]]), faqPageSchema(copy.faq)]} />
    <nav aria-label="Breadcrumb"><Link href={`/${locale}`}>Samaan Bol</Link> / <Link href={`/${locale}/guides`}>{common.guides}</Link> / {copy.title}</nav>
    <article>
      <header className="subscription-section">
        <p className="guide-byline">{inline(common.byline.replace('{date}', date), locale)}</p>
        <h1>{copy.title}</h1>
        <p className="subscription-lead">{copy.lead}</p>
      </header>
      <Sections sections={copy.sections} locale={locale} openShot={common.openShot} />
      <section className="subscription-section">
        <h2>{copy.faqHeading}</h2>
        <div className="faq-list">{copy.faq.map(({ q, a }) => <details key={q} open><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <section className="subscription-section">
        <h2>{common.tryHeading}</h2>
        <p>{inline(common.tryText, locale)}</p>
        <AppDownloadLinks />
      </section>
      <section className="subscription-section">
        <h2>{common.moreGuides}</h2>
        <div className="guide-list">{others.map((item) => <Link key={item} href={`/${locale}/guides/${item}`}><strong>{all[guideKeys[item]].title}</strong><span>{all[guideKeys[item]].summary}</span></Link>)}</div>
      </section>
    </article>
  </Frame>;
}

export function LocalizedGuidesHub({ locale }: { locale: TranslatedLocale }) {
  const all = guideLocales[locale];
  const { common } = all;
  const slugs = guides.map((guide) => guide.path.replace('/guides/', '') as GuideSlug);
  return <Frame locale={locale} path="/guides">
    <JsonLd data={[organizationSchema, breadcrumbSchema([['Samaan Bol', `/${locale}`], [common.guides, `/${locale}/guides`]]), {
      '@context': 'https://schema.org', '@type': 'ItemList', name: common.hubH1, inLanguage: getLocaleMeta(locale).hreflang,
      itemListElement: slugs.map((slug, index) => ({ '@type': 'ListItem', position: index + 1, name: all[guideKeys[slug]].title, url: absoluteUrl(`/${locale}/guides/${slug}`) })),
    }]} />
    <nav aria-label="Breadcrumb"><Link href={`/${locale}`}>Samaan Bol</Link> / {common.guides}</nav>
    <section className="subscription-section">
      <h1>{common.hubH1}</h1>
      <p className="subscription-lead">{common.hubLead}</p>
      <div className="guide-list">{slugs.map((slug) => <Link key={slug} href={`/${locale}/guides/${slug}`}><strong>{all[guideKeys[slug]].title}</strong><span>{all[guideKeys[slug]].summary}</span></Link>)}</div>
    </section>
  </Frame>;
}

export function LocalizedAbout({ locale }: { locale: TranslatedLocale }) {
  const { about, common } = guideLocales[locale];
  const url = absoluteUrl(`/${locale}/about`);
  return <Frame locale={locale} path="/about">
    <JsonLd data={[organizationSchema, breadcrumbSchema([['Samaan Bol', `/${locale}`], [common.about, `/${locale}/about`]]), {
      '@context': 'https://schema.org', '@type': 'AboutPage', '@id': `${url}#page`, url,
      name: about.title, description: about.description, inLanguage: getLocaleMeta(locale).hreflang, about: { '@id': absoluteUrl('/#organization') },
    }]} />
    <nav aria-label="Breadcrumb"><Link href={`/${locale}`}>Samaan Bol</Link> / {common.about}</nav>
    <article>
      <header className="subscription-section">
        <h1>{about.h1}</h1>
        <p className="subscription-lead">{about.lead}</p>
      </header>
      <Sections sections={about.sections} locale={locale} openShot={common.openShot} />
    </article>
  </Frame>;
}
