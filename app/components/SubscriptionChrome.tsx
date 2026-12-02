import Link from 'next/link';
import { defaultLocale, type Locale, type PageKind, localizedPath, webAppHref } from '../i18n';
import { getSubscriptionStrings } from '../content/subscriptionStrings';
import { getUdhaarCopy } from '../content/udhaarPage';
import { getLocaleHomeSlots } from '../content/localeHomeSlots';
import { guideLabels } from '../content/guidesLocales/labels';
import { localHref } from '../content/guidesLocales/types';
import { languageSwitcher } from '../content/localized';
import { appStoreUrl, playStoreUrl } from '../seo';
import { phoneLinkHtml, socialButtonsHtml } from '../content/socialIcons';
import { hasShopPages, shopHref, shopHubPath, shopNavLabels, voicePagePath } from '../content/shopPages/slugs';

export const appStoreLinkUrl = appStoreUrl;
export const supportEmail = 'samaan-bol@outlook.com';

const stencilSvg = (id: string) =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs><mask id="${id}"><rect x="0" y="0" width="100" height="100" fill="white"/><rect x="24" y="18" width="52" height="8" rx="4" fill="black"/><rect x="38" y="18" width="24" height="36" rx="12" fill="black"/><path d="M 28 42 A 22 22 0 0 0 72 42" fill="none" stroke="black" stroke-width="8" stroke-linecap="round"/><rect x="46" y="72" width="8" height="10" rx="4" fill="black"/><rect x="36" y="32" width="28" height="4" fill="white"/><rect x="36" y="44" width="28" height="4" fill="white"/></mask></defs><circle cx="50" cy="50" r="50" fill="#ea580c" mask="url(#${id})"/></svg>`;

type ChromeProps = { locale?: Locale; page: PageKind; showLanguageSwitcher?: boolean; /** English path of a page translated at the same path in every language. */ path?: string; /** Languages the page is published in, when not all of them; limits the language menu. */ locales?: readonly Locale[] };

export function SubscriptionNav({ locale = defaultLocale, page, showLanguageSwitcher = true, path, locales }: ChromeProps) {
  const t = getSubscriptionStrings(locale);
  const menuLabel = getLocaleHomeSlots(locale)?.ariaMenu ?? 'Menu';
  const home = localizedPath(locale, 'home');
  const pricingHref = localizedPath(locale, 'pricing');
  const webHref = webAppHref(locale);
  const switcherHtml = languageSwitcher(locale, page, path, locales);

  return (
    <nav id="nav">
      <div className="container">
        <div className="nav-inner">
          <Link href={home} className="logo">
            <div className="logo-mark" dangerouslySetInnerHTML={{ __html: stencilSvg('stencil-sub-nav') }} />
            <div className="logo-text">
              Samaan<span>Bol</span>
            </div>
          </Link>
          <ul className="nav-links">
            <li>
              <a href={`${home}#features`}>{t.nav.features}</a>
            </li>
            <li>
              <Link href={pricingHref}>{t.nav.pricing}</Link>
            </li>
            {hasShopPages(locale) ? <li><Link href={shopHref(locale, shopHubPath)}>{shopNavLabels[locale].shops}</Link></li> : null}
            <li>
              <Link href={localHref(locale, '/guides')}>{guideLabels[locale]?.guides ?? 'Guides'}</Link>
            </li>
            <li>
              <Link href={localHref(locale, '/about')}>{guideLabels[locale]?.about ?? 'About'}</Link>
            </li>
            <li>
              <Link href="/shop" className="nav-cta">
                {t.nav.openShop ?? 'Open shop'}
              </Link>
            </li>
          </ul>
          {showLanguageSwitcher ? <span dangerouslySetInnerHTML={{ __html: switcherHtml }} /> : null}
          <button type="button" className="mobile-menu-btn" aria-label={menuLabel}>
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
}

export function SubscriptionFooter({ locale = defaultLocale, page }: ChromeProps) {
  const t = getSubscriptionStrings(locale);
  const home = localizedPath(locale, 'home');
  const pricingHref = localizedPath(locale, 'pricing');
  const webHref = webAppHref(locale);
  const udhaarHref = localizedPath(locale, 'udhaar');
  const accountHref = localizedPath(locale, 'account');
  const contactHref = localizedPath(locale, 'contact');
  const refundHref = localizedPath(locale, 'refund');
  const privacyHref = localizedPath(locale, 'privacy');
  const termsHref = localizedPath(locale, 'terms');
  void page;

  const homeAnchor = (anchor: string) => `${home}#${anchor}`;

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={home} className="logo">
              <div className="logo-mark" dangerouslySetInnerHTML={{ __html: stencilSvg('stencil-sub-footer') }} />
              <div className="logo-text">
                Samaan<span>Bol</span>
              </div>
            </Link>
            <p>{t.brand.tagline}</p>
            <AppDownloadLinks />
            <div dangerouslySetInnerHTML={{ __html: socialButtonsHtml() }} />
          </div>
          <div className="footer-col">
            <p className="footer-heading">{t.footer.product}</p>
            <ul>
              <li>
                <a href={homeAnchor('features')}>{t.footer.features}</a>
              </li>
              <li>
                <Link href={webHref}>{t.nav.webApp ?? 'Web app'}</Link>
              </li>
              <li><Link href={localHref(locale, '/guides/voice-billing-for-kirana')}>{guideLabels[locale]?.voiceGuide ?? 'Voice billing guide'}</Link></li>
              <li>
                <Link href={udhaarHref}>{getUdhaarCopy(locale).navLabel}</Link>
              </li>
              {hasShopPages(locale) ? <>
                <li><Link href={shopHref(locale, shopHubPath)}>{shopNavLabels[locale].hub}</Link></li>
                <li><Link href={shopHref(locale, voicePagePath)}>{shopNavLabels[locale].voice}</Link></li>
              </> : null}
              <li>
                <Link href={pricingHref}>{t.footer.pricing}</Link>
              </li>
              <li>
                <Link href="/shop">{t.nav.openShop ?? 'Open shop'}</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <p className="footer-heading">{t.footer.company}</p>
            <ul>
              <li><Link href={localHref(locale, '/about')}>{guideLabels[locale]?.about ?? 'About'}</Link></li>
              <li><Link href={localHref(locale, '/guides')}>{guideLabels[locale]?.guides ?? 'Guides'}</Link></li>
              {locale === defaultLocale ? <li><Link href="/compare">Compare</Link></li> : null}
              {locale === defaultLocale ? <li><Link href="/tools/gst-bill-format">GST bill format</Link></li> : null}
              <li>
                <Link href={contactHref}>{t.footer.contact}</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <p className="footer-heading">{t.footer.support}</p>
            <ul>
              <li dangerouslySetInnerHTML={{ __html: phoneLinkHtml() }} />
              <li>
                <Link href={accountHref}>{t.nav.billing ?? 'Billing'}</Link>
              </li>
              <li>
                <Link href={refundHref}>{t.footer.refund}</Link>
              </li>
              <li>
                <Link href={privacyHref}>{t.footer.privacy}</Link>
              </li>
              <li>
                <Link href={termsHref}>{t.footer.terms}</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
          <span className="made-in-india">Made with ♥ in India 🇮🇳</span>
        </div>
      </div>
    </footer>
  );
}

export function AppDownloadLinks() {
  return (
    <div className="app-download-links">
      <a href={playStoreUrl} data-store-placement="shared_download">Google Play</a>
      <a href={appStoreUrl} data-store-placement="shared_download">App Store</a>
    </div>
  );
}
