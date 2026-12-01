import type { Metadata } from 'next';
import { ComparisonHub } from '../../components/ComparisonArticle';
import { hub } from '../../content/comparisons';
import { pageMetadata } from '../../seo';

// English only: no language menu and no hreflang alternates.
export const metadata: Metadata = pageMetadata({ title: hub.title, description: hub.description, path: hub.path, languageAlternates: false });

export default function ComparePage() {
  return <ComparisonHub />;
}
