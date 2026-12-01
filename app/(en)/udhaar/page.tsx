import type { Metadata } from 'next';
import { HomeEffects } from '../../components/HomeEffects';
import { LanguageSelectEffects } from '../../components/LanguageSelectEffects';
import { SubscriptionFooter, SubscriptionNav } from '../../components/SubscriptionChrome';
import { UdhaarArticle } from '../../components/UdhaarArticle';
import { getUdhaarCopy } from '../../content/udhaarPage';
import { pageMetadata } from '../../seo';

const copy = getUdhaarCopy('en');

export const metadata: Metadata = pageMetadata({
  title: copy.title,
  description: copy.description,
  path: '/udhaar',
  page: 'udhaar',
  keywords: ['udhaar on the bill', 'udhaar app for shops', 'record udhaar on bill', 'customer udhaar account', 'udhar ka hisab'],
});

export default function UdhaarPage() {
  return (
    <>
      <SubscriptionNav locale="en" page="udhaar" />
      <UdhaarArticle locale="en" />
      <SubscriptionFooter locale="en" page="udhaar" />
      <HomeEffects />
      <LanguageSelectEffects />
    </>
  );
}
