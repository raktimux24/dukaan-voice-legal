import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ComparisonArticle } from '../../../components/ComparisonArticle';
import { comparePath, comparisons } from '../../../content/comparisons';
import { pageMetadata } from '../../../seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return comparisons.map(({ slug }) => ({ slug }));
}

// English only: no language menu and no hreflang alternates.
export async function generateMetadata({ params }: PageProps<'/compare/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const comparison = comparisons.find((item) => item.slug === slug);
  if (!comparison) return {};
  return pageMetadata({ title: comparison.title, description: comparison.description, path: comparePath(slug), languageAlternates: false });
}

export default async function ComparisonPage({ params }: PageProps<'/compare/[slug]'>) {
  const { slug } = await params;
  const comparison = comparisons.find((item) => item.slug === slug);
  if (!comparison) notFound();
  return <ComparisonArticle comparison={comparison} />;
}
