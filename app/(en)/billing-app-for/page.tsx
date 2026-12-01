import type { Metadata } from 'next';
import { shopPageMetadata, ShopsHubPage } from '../../components/ShopPages';
import { shopHubPath } from '../../content/shopPages/slugs';

export const metadata: Metadata = shopPageMetadata('en', shopHubPath);

export default function ShopTypes() {
  return <ShopsHubPage locale="en" />;
}
