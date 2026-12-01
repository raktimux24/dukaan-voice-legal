import { socialProfiles, supportPhone } from '../seo';

const icon = (body: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

/** Simple line drawings, in the site's own stroke style, for each public profile. */
const icons: Record<(typeof socialProfiles)[number]['name'], string> = {
  Instagram: icon('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.9"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>'),
  Facebook: icon('<path d="M14.5 21v-7.5h2.6l.4-3.2h-3V8.4c0-.9.3-1.6 1.6-1.6h1.6V4a17 17 0 0 0-2.3-.1c-2.4 0-4 1.4-4 4.1v2.3H8.8v3.2h2.6V21"/>'),
  YouTube: icon('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10.2 9.3 4.6 2.7-4.6 2.7z" fill="currentColor"/>'),
};

/** Icon buttons for Samaan Bol's profiles. Each is named for screen readers. */
export function socialButtonsHtml() {
  return `<ul class="social-buttons">${socialProfiles.map((profile) => `<li><a href="${profile.url}" rel="noopener" aria-label="Samaan Bol — ${profile.name}" title="${profile.name}">${icons[profile.name]}</a></li>`).join('')}</ul>`;
}

/** The support phone line as a tap-to-call link with a handset drawing. */
export function phoneLinkHtml() {
  return `<a class="footer-phone" href="tel:${supportPhone.tel}">${icon('<path d="M6.6 3.5h2.6l1.3 4-1.9 1.4a11.5 11.5 0 0 0 6.5 6.5l1.4-1.9 4 1.3v2.6a2 2 0 0 1-2.1 2A16.4 16.4 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1z"/>')}<span>${supportPhone.display}</span></a>`;
}
