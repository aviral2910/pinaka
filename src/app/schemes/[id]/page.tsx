import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { schemesData, getSchemeBySlug } from '@/data/schemes';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EligibilityPopup from '@/components/EligibilityPopup';
import SchemeDetailClient from './SchemeDetailClient';

export function generateStaticParams() {
  return schemesData.map((scheme) => ({
    id: scheme.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const scheme = getSchemeBySlug(id);
  if (!scheme) return { title: 'Scheme Not Found' };
  return {
    title: `${scheme.name} — Advisory & Documentation`,
    description: scheme.overview,
    alternates: { canonical: `/schemes/${scheme.slug}` },
  };
}

export default async function SchemePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const scheme = getSchemeBySlug(resolvedParams.id);

  if (!scheme) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#0F1F1C] selection:bg-[#0D3B36] selection:text-white flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-20">
        <SchemeDetailClient scheme={scheme} />
      </main>

      <Footer />
      <EligibilityPopup />
    </div>
  );
}
