import type { Locale } from '../i18n';
import { metaDescription as clip } from './localeSeo';
import { getLocalizedHtml } from './localized';
import { getSubscriptionStrings } from './subscriptionStrings';
import { getPricingMetadataCopy } from './pricingPage';

/**
 * Legal pages open with a greeting ("Welcome to …"). When that is all that fits, describe the page
 * with the sentence after it instead, provided that one fits whole.
 */
function legalDescription(paragraph: string) {
  const first = clip(paragraph);
  if ([...first].length >= 80) return first;
  const next = clip(paragraph.slice(paragraph.indexOf(first) + first.length));
  return /[।.!?|]$/.test(next) && next.length > first.length ? next : first;
}

/** Where no opening sentence of the page fits in 160 characters, the description is written by hand. */
const writtenDescriptions: Partial<Record<Locale, Partial<Record<'privacy' | 'terms', string>>>> = {
  ml: { privacy: 'Samaan Bol എന്ത് വിവരങ്ങൾ ശേഖരിക്കുന്നു, അവ എങ്ങനെ ഉപയോഗിക്കുന്നു, ആരുമായി പങ്കിടുന്നു, നിങ്ങളുടെ അവകാശങ്ങൾ എന്തെല്ലാം എന്ന് ഈ സ്വകാര്യതാ നയം വിശദീകരിക്കുന്നു.' },
};

export function localizedPageCopy(locale: Locale, page: 'pricing' | 'contact' | 'privacy' | 'terms') {
  if (page === 'pricing') {
    return getPricingMetadataCopy(locale);
  }

  if (page === 'contact') {
    const contact = getSubscriptionStrings(locale).contact;
    return {
      title: `${contact.heading} — Samaan Bol`,
      description: clip(contact.lead),
    };
  }

  const html = getLocalizedHtml(page, locale);
  const heading = html.match(/<h1>([^<]+)<\/h1>/)?.[1]?.trim();
  const paragraph = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)]
    .map((match) => match[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())
    .find((text) => text.length > 80);

  return {
    title: `${heading ?? (page === 'privacy' ? 'Privacy Policy' : 'Terms of Service')} — Samaan Bol`,
    description: writtenDescriptions[locale]?.[page] ?? legalDescription(paragraph ?? ''),
  };
}
