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
  // A phone showing a short bill.
  'how-to-make-a-bill-on-your-phone': icon('<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M10 7.5h4M10 11h4M10 14.5h2.5M11 18.5h2"/>'),
  // A receipt with plain lines and no tax mark.
  'how-to-make-a-bill-without-a-gst-number': icon('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>'),
  // A chat bubble carrying two lines of a bill.
  'how-to-send-a-bill-on-whatsapp': icon('<path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z"/><path d="M9 10h6M9 13.5h4"/>'),
  // A counter machine with its paper slip, beside a phone.
  'billing-machine-or-billing-app': icon('<path d="M2.5 13h10v7h-10zM4.5 13V9.5h6V13M6 4h3v5.5H6z"/><path d="M5 16.5h1M7.25 16.5h1M9.5 16.5h1"/><rect x="16" y="6" width="5.5" height="14" rx="1.3"/><path d="M18.2 17.2h1"/>'),
  // A ruled register with columns.
  'how-to-keep-a-stock-register-on-your-phone': icon('<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 8h16M4 12.5h16M4 17h16M10 8v13"/>'),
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
