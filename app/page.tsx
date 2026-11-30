import type { Metadata } from 'next';
import SiteChrome from '@/components/SiteChrome';
import { ROOT_PAGES } from '@/data/pages';

const pageData = ROOT_PAGES['index'];

export const metadata: Metadata = {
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

export default function HomePage() {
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
