import type { Metadata } from 'next';
import Link from 'next/link';
import { GuideArticle } from '../../../components/GuideArticle';
import { guideFor, guideLanguageAlternates } from '../../../content/guides';
import { pageMetadata } from '../../../seo';

const guide = guideFor('/guides/how-to-send-a-bill-on-whatsapp');
const description = 'Send a shop bill on WhatsApp as a message, an image or a PDF. Steps for the phone and the browser, what the customer receives, and what to check first.';
const faq = [
  { q: 'Can I send a bill to a customer whose number is not in my contacts?', a: 'Yes. If the customer’s mobile number is on the bill, Samaan Bol opens WhatsApp on that number with the bill already typed. If there is no number on the bill, WhatsApp asks you to pick the chat.' },
  { q: 'Is the bill sent automatically?', a: 'No. The app prepares the bill and opens WhatsApp. Nothing reaches the customer until you press send in WhatsApp, so you can read the message first.' },
  { q: 'Does the customer need to install Samaan Bol?', a: 'No. The bill arrives as an ordinary WhatsApp message, image or PDF. The customer only needs WhatsApp.' },
  { q: 'Can I send an old bill again?', a: 'Yes. Open the bill from your sales and send it again. This works in the phone app and in the browser.' },
  { q: 'Is sending a bill on WhatsApp a paid feature?', a: 'No. Sharing a bill is part of everyday billing, which is in the Free plan. It uses your own WhatsApp and your own data connection. Udhaar and WhatsApp reminders for udhaar are Premium.' },
];

export const metadata: Metadata = pageMetadata({ title: `${guide.title} — Samaan Bol`, description, path: guide.path, languages: guideLanguageAlternates(guide.path) });

export default function WhatsAppBillGuide() {
  return (
    <GuideArticle
      guide={guide}
      description={description}
      faq={faq}
      faqHeading="Questions about WhatsApp bills"
      lead="To send a bill on WhatsApp, complete the sale, tap Send on WhatsApp, check the message and press send. In Samaan Bol the bill goes as a typed message with your shop’s name, the bill number, the items and the total. You can also share it as an image or a PDF. Sharing a bill is part of everyday billing, which is free. Voice billing is a Premium feature with a trial and needs internet. This guide covers the steps on a phone and in a browser, and what to check before you send."
    >
      <section className="subscription-section">
        <h2>Three ways the bill can travel</h2>
        <div className="guide-table"><table><caption>Message, image and PDF compared</caption><thead><tr><th scope="col">Format</th><th scope="col">What the customer gets</th><th scope="col">Use it when</th></tr></thead><tbody>
          <tr><th scope="row">WhatsApp message</th><td>The bill typed out in the chat: shop name, bill number, date, each item and the total.</td><td>Every day. It opens instantly and is easy to read on any phone.</td></tr>
          <tr><th scope="row">Image</th><td>A picture of the bill as it would look on paper.</td><td>The customer wants something that looks like a printed bill.</td></tr>
          <tr><th scope="row">PDF</th><td>A file the customer can save, forward or print.</td><td>The customer keeps records or needs a printout.</td></tr>
        </tbody></table></div>
      </section>
      <section className="subscription-section">
        <h2>Send a bill from your phone</h2>
        <ol className="step-list">
          <li><strong>Complete the sale.</strong> Add the items, check the bill, choose cash, UPI or udhaar, and complete it. Only a completed sale has a bill to send.</li>
          <li><strong>Tap Send on WhatsApp.</strong> The button is on the screen you see as soon as the sale is done.</li>
          <li><strong>Let WhatsApp find the customer.</strong> If the customer’s mobile number is on the bill, their chat opens with the bill typed in. If not, choose the chat yourself.</li>
          <li><strong>Read the message and press send.</strong> Check the name at the top of the chat. A bill sent to the wrong person cannot be taken back by the app.</li>
          <li><strong>Send it later if you need to.</strong> Open the bill from your sales and tap Send on WhatsApp again.</li>
        </ol>
        <p>To send a picture or a file instead, use the Image or PDF option on the same screen. Your phone then shows its usual share options, and you choose WhatsApp.</p>
        <p>If WhatsApp is not installed on the phone, the app tells you and opens the phone’s share options with the bill as an image.</p>
      </section>
      <section className="subscription-section">
        <h2>Send a bill from the browser</h2>
        <p>The same shop opens in a browser on a laptop. Open the bill from your sales and choose Send on WhatsApp. WhatsApp opens in a new tab with the bill typed in, on the customer’s number if the bill has one. Press send there.</p>
        <p>The browser can also print the bill or save it as a PDF through your computer’s own print window.</p>
      </section>
      <section className="subscription-section">
        <h2>What the message contains</h2>
        <ul className="guide-points">
          <li>Your shop’s name, in bold.</li>
          <li>The bill number and the date.</li>
          <li>One line for each item: name, quantity, rate and amount.</li>
          <li>The discount, if you gave one.</li>
          <li>The total, in bold.</li>
          <li>The balance due, if part of the bill is on udhaar.</li>
          <li>A line of thanks.</li>
        </ul>
        <p>The words on a bill can be set in your shop’s bill settings. Send one bill to your own number first and read it as a customer would.</p>
      </section>
      <section className="subscription-section">
        <h2>Check these before you send</h2>
        <p><strong>The right customer.</strong> Add the mobile number when you choose the customer, and read it back to them. One wrong digit sends the bill to a stranger.</p>
        <p><strong>The right bill.</strong> Read the items and the total once more. The message repeats whatever the bill says.</p>
        <p><strong>What a sent bill proves.</strong> A sent message shows that you shared the bill. It does not show that the customer read it, and it does not confirm a payment. For UPI, check the money in your own account.</p>
        <p><strong>Udhaar.</strong> A bill with udhaar shows the balance due. Recording udhaar and sending reminders for it are Premium features. <Link href="/udhaar">Read how udhaar stays on the bill</Link>.</p>
      </section>
      <section className="subscription-section">
        <h2>Where this fits in your day</h2>
        <p>A bill on WhatsApp replaces the paper slip for most customers, and it costs nothing to send. If your customers insist on paper, compare <Link href="/guides/billing-machine-or-billing-app">a billing machine with a billing app</Link>. New to billing on a phone? Start with <Link href="/guides/how-to-make-a-bill-on-your-phone">how to make a bill on your phone</Link>, or see <Link href="/voice-billing">how a bill is made by voice</Link> and <Link href="/billing-app-for">how billing fits your kind of shop</Link>.</p>
      </section>
    </GuideArticle>
  );
}
