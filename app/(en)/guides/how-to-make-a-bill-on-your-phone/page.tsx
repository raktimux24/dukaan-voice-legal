import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '../../../components/GuideArticle';
import { guideFor, guideLanguageAlternates } from '../../../content/guides';
import { pageMetadata } from '../../../seo';

const guide = guideFor('/guides/how-to-make-a-bill-on-your-phone');
const description = 'Make a shop bill on your phone in six steps: save your products, speak, search or scan the items, check the bill, take cash or UPI, and share it.';
const faq = [
  { q: 'Can I make a bill on my phone for free?', a: 'Yes. In Samaan Bol the Free plan includes typing, search and barcode billing, products and stock, cash and UPI QR bills, and GST-enabled billing. Speaking the bill, udhaar and full sales reports are Premium, at ₹499 a month or ₹3,999 a year per shop.' },
  { q: 'Do I need a printer to give the customer a bill?', a: 'No. After the sale you can send the bill on WhatsApp as a message, an image or a PDF. If you want paper, open the same shop in a browser on a computer and print the bill from there.' },
  { q: 'Can I make a bill by speaking in Hindi?', a: 'Yes. Samaan Bol takes spoken sales in Hindi, Hinglish, Bengali, Tamil, Telugu, Marathi, Kannada, Gujarati, Malayalam and English. Voice billing is a Premium feature, works in the phone app and needs internet. Always read the bill before you complete it.' },
  { q: 'Does making a bill update my stock?', a: 'Yes. When you complete a sale, the tracked stock of each item on the bill goes down. You do not enter the same sale again as a stock removal.' },
  { q: 'Can I make the same bills on a laptop?', a: 'Yes. The same shop opens in a browser. There you search or scan the items, complete the sale and print or share the bill. Speaking the bill is in the phone app.' },
];

export const metadata: Metadata = pageMetadata({ title: `${guide.title} — Samaan Bol`, description, path: guide.path, languages: guideLanguageAlternates(guide.path) });

export default function PhoneBillGuide() {
  return (
    <GuideArticle
      guide={guide}
      description={description}
      faq={faq}
      faqHeading="Questions about billing on a phone"
      lead="To make a bill on your phone, save your products once. After that, each bill takes four moves: add the items by speaking, searching or scanning, check the bill, choose how the customer paid, and share it. In Samaan Bol, typing, search and barcode billing are free. Speaking the bill is a Premium feature with a 7-day trial for eligible new shops, and it needs internet. This guide takes you through the first bill for your shop."
    >
      <section className="subscription-section">
        <h2>What you need before the first bill</h2>
        <div className="guide-table"><table><caption>The four things to have ready</caption><thead><tr><th scope="col">You need</th><th scope="col">Why</th></tr></thead><tbody>
          <tr><th scope="row">An Android phone or an iPhone</th><td>Samaan Bol runs on both. The same shop also opens in a browser on a laptop.</td></tr>
          <tr><th scope="row">Your product list</th><td>Each product needs a name, a selling price and a unit, such as piece, kilogram or metre. A bill is built from saved products.</td></tr>
          <tr><th scope="row">An internet connection</th><td>Needed to set up the shop, for voice billing and for udhaar.</td></tr>
          <tr><th scope="row">Your shop’s UPI ID</th><td>Optional. With it, checkout can show a UPI QR for the exact bill amount.</td></tr>
        </tbody></table></div>
      </section>
      <section className="subscription-section">
        <h2>Three ways to put items on the bill</h2>
        <div className="guide-table"><table><caption>Speaking, searching and scanning on a phone</caption><thead><tr><th scope="col">Way</th><th scope="col">Best for</th><th scope="col">Keep in mind</th></tr></thead><tbody>
          <tr><th scope="row">Speak the items</th><td>Loose goods and several items said together, such as “two kilos of sugar and one soap”.</td><td>Premium, phone app only, needs internet. Read the bill back before completing it.</td></tr>
          <tr><th scope="row">Search by name</th><td>Any saved product. Works in every plan.</td><td>Slower when a customer buys many items.</td></tr>
          <tr><th scope="row">Scan the barcode</th><td>Packed goods with a printed barcode. The phone’s camera is the scanner.</td><td>Save the barcode against the product once. Loose items have none.</td></tr>
        </tbody></table></div>
        <p>Most shops use two of the three. A medical or electronics shop will mostly scan. A shop selling loose or counted goods gains most from speaking. <Link href="/voice-billing">See what voice billing is and how it works</Link>.</p>
      </section>
      <section className="subscription-section">
        <h2>Make your first bill in six steps</h2>
        <ol className="step-list">
          <li><strong>Download the app and create your shop.</strong> Samaan Bol is free to download from Google Play and the App Store. Choose your shop type when you set up. There are eight, from general stores to service shops.</li>
          <li><strong>Save the products you sell.</strong> Enter the name, selling price and unit, and the stock you have today. Start with the twenty items you sell most. If you already keep a list, import it from Excel or CSV and review the rows before confirming.</li>
          <li><strong>Start a sale and add the items.</strong> Speak them, search for them or scan them. Set the quantity for each: 2 kg, 3 pieces, 1.5 metres.</li>
          <li><strong>Check the bill.</strong> Read the product, quantity, unit and price on every line. Fix a wrong line now. It is harder to correct after the customer has left.</li>
          <li><strong>Choose how the customer paid.</strong> Pick cash, UPI or udhaar, or split the bill between them. For UPI, show the QR and confirm on your own phone that the money arrived. Udhaar is a Premium feature and needs the customer’s name.</li>
          <li><strong>Complete the sale once, then share the bill.</strong> The bill gets its number, the stock of each item goes down, and the sale joins today’s totals. Send the bill on WhatsApp if the customer wants it.</li>
        </ol>
        <p>The whole sale, from first item to shared bill, is one flow. <Link href="/guides/how-to-send-a-bill-on-whatsapp">See how sending a bill on WhatsApp works</Link>.</p>
      </section>
      <section className="subscription-section">
        <h2>What the customer’s bill shows</h2>
        <p>A bill from the app carries your shop’s name, the bill number and date, each item with its quantity, rate and amount, any discount, and the total. If part of the bill is on udhaar, it also shows the balance due.</p>
        <p><strong>Registered for GST?</strong> Enter your registration and product tax details first. <Link href="/guides/gst-billing-for-small-shops">See what to set up for GST billing</Link>.</p>
        <p><strong>No GST number?</strong> You can still bill. <Link href="/guides/how-to-make-a-bill-without-a-gst-number">See how to make a bill without a GST number</Link>.</p>
      </section>
      <section className="subscription-section">
        <h2>When the phone is not the best tool</h2>
        <p>A phone is the quickest thing to pick up at a small counter. It is not always the best fit. For long bills, a keyboard and a large screen are faster, so open the same shop in a browser on a laptop. If every customer expects a printed slip, read <Link href="/guides/billing-machine-or-billing-app">billing machine or billing app</Link> before you decide.</p>
        <p>Voice billing and new udhaar sales need internet. If the connection drops, the phone app can keep billing from the shop details it has saved, and it sends the completed sales when you are back online. On a noisy day, search or scan instead of speaking.</p>
        <p>The steps are the same whatever you sell. <Link href="/billing-app-for">See how billing fits each of the eight shop types</Link>.</p>
      </section>
    </GuideArticle>
  );
}
