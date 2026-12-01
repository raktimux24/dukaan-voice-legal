import Link from 'next/link';

const icon = (body: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

/** One line drawing per guide, keyed by its address. */
const icons: Record<string, string> = {
  // Two options weighed against each other.
  'how-to-choose-a-billing-app-for-your-shop': icon('<path d="M12 4v16M7 20h10M5 8h14"/><path d="m5 8-2.5 6a2.7 2.7 0 0 0 5 0zM19 8l-2.5 6a2.7 2.7 0 0 0 5 0z"/>'),
  // A microphone.
  'voice-billing-for-kirana': icon('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/>'),
  // A receipt with a tax line.
  'gst-billing-for-small-shops': icon('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="m9.5 13 5-5M9.7 8.2h.01M14.3 12.8h.01"/>'),
  // Stacked boxes.
  'stock-tracking-for-small-shops': icon('<path d="M3 13h8v8H3zM13 13h8v8h-8zM8 3h8v8H8z"/><path d="M12 3v3M7 13v3M17 13v3"/>'),
};
const arrow = icon('<path d="M5 12h14M13 6l6 6-6 6"/>');

/** A card that leads to a guide: its drawing, its place in the set, title, summary and an arrow. */
export function GuideCard({ href, slug, title, summary }: { href: string; slug: string; title: string; summary: string }) {
  return (
    <Link href={href} className="gd-card">
      <span className="gd-card-top">
        <span className="gd-card-icon" dangerouslySetInnerHTML={{ __html: icons[slug] ?? arrow }} />
        <span className="gd-card-num" aria-hidden="true" />
      </span>
      <strong>{title}</strong>
      <span className="gd-card-sum">{summary}</span>
      <span className="gd-card-go" aria-hidden="true" dangerouslySetInnerHTML={{ __html: arrow }} />
    </Link>
  );
}
