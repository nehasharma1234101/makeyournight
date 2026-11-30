import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteChrome from '@/components/SiteChrome';
import { ROOT_PAGES } from '@/data/pages';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return Object.keys(ROOT_PAGES)
    .filter((slug) => slug !== 'index')
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const cleanSlug = params.slug;
  const pageData = ROOT_PAGES[cleanSlug];
  if (!pageData) return {};

  return {
    title: pageData.title,
    description: pageData.description,
    alternates: {
      canonical: pageData.canonical,
    },
    openGraph: {
      title: pageData.title,
      description: pageData.description,
      url: pageData.canonical,
    },
  };
}

export default function RootSpokePage({ params }: PageProps) {
  const cleanSlug = params.slug;
  if (cleanSlug === 'index') notFound();

  const pageData = ROOT_PAGES[cleanSlug];
  if (!pageData) notFound();

  return (
    <>
      {pageData.schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <SiteChrome
        defaultCategory={pageData.defaultCategory}
        defaultZone={pageData.defaultZone}
        defaultOrigin={pageData.defaultOrigin}
        excludeSlug={pageData.excludeSlug}
        maxItems={pageData.maxItems}
      >
        <div dangerouslySetInnerHTML={{ __html: pageData.bodyHtml }} />
      </SiteChrome>
    </>
  );
}
