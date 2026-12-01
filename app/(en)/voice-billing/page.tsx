import type { Metadata } from 'next';
import { shopPageMetadata, VoiceBillingPage } from '../../components/ShopPages';
import { voicePagePath } from '../../content/shopPages/slugs';

export const metadata: Metadata = shopPageMetadata('en', voicePagePath);

export default function VoiceBilling() {
  return <VoiceBillingPage locale="en" />;
}
