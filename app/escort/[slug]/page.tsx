import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteChrome from '@/components/SiteChrome';
import { PROFILE_PAGES } from '@/data/pages';

interface ProfilePageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return Object.keys(PROFILE_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  const cleanSlug = params.slug;
  const pageData = PROFILE_PAGES[cleanSlug];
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

export default function EscortProfilePage({ params }: ProfilePageProps) {
  const cleanSlug = params.slug;
  const pageData = PROFILE_PAGES[cleanSlug];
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
