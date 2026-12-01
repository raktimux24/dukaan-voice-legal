import Link from 'next/link';

export const metadata = { title: { absolute: 'Store not available — Samaan Bol' }, robots: { index: false, follow: false } };

/** Shown with a 404 when a store or product address is wrong, or the shop has taken its store offline. */
export default function StoreNotFound() {
  return (
    <main className="subscription-main guide-main">
      <h1>This store is not available</h1>
      <p className="subscription-lead">The link may be wrong, or the shop may have taken its online store offline. Ask the shop for its current link.</p>
      <p><Link href="/">Go to Samaan Bol</Link></p>
    </main>
  );
}
