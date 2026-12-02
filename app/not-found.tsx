import type { Metadata } from 'next';
import Link from 'next/link';
import { servicesData } from '@/lib/servicesData';

// Real 404 page. Returns HTTP 404 (so search engines drop dead URLs) while
// still giving lost visitors a path to the pages that book jobs.
export const metadata: Metadata = {
  title: 'Page Not Found | Funk Away GCS',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-24">
      <div className="text-center max-w-2xl">
        <p className="text-xs font-black uppercase tracking-widest text-cyan-600 mb-2">404</p>
        <h1 className="font-display text-4xl font-black text-slate-900 uppercase tracking-tight mb-4">
          Page Not Found
        </h1>
        <p className="text-slate-600 font-medium mb-8">
          That page doesn&apos;t exist, but we can still wash the funk away. Try one of these:
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {Object.entries(servicesData).map(([slug, s]) => (
            <Link
              key={slug}
              href={`/services/${slug}`}
              className="bg-white border border-cyan-100 hover:border-cyan-300 text-slate-700 font-semibold text-sm px-4 py-2 rounded-xl"
            >
              {s.title}
            </Link>
          ))}
        </div>
        <Link href="/" className="text-cyan-700 font-bold underline">
          Back to the home page
        </Link>
      </div>
    </main>
  );
}
