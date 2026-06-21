import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllDestinations, getDestinationBySlug } from '@/data/destinations';
import { getPostsByDestination } from '@/data/posts';
import PostCard from '@/components/PostCard';
import Newsletter from '@/components/Newsletter';
import { ChevronLeft, Globe, FileText } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllDestinations().map(d => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return {};
  return {
    title: `${dest.name} Travel Guide`,
    description: dest.description,
    openGraph: {
      images: [{ url: dest.coverImage }],
    },
  };
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) notFound();

  const posts = getPostsByDestination(slug);

  return (
    <>
      {/* Hero */}
      <div className="relative h-[55vh] sm:h-[70vh] overflow-hidden">
        <Image
          src={destination.coverImage}
          alt={destination.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end pb-14 px-4 sm:px-8 max-w-5xl mx-auto w-full left-0 right-0">
          <span className="text-5xl mb-3 block">{destination.flag}</span>
          <div className="inline-flex items-center gap-1.5 text-amber-400 text-sm mb-2">
            <Globe size={14} /> {destination.region}
          </div>
          <h1
            className="text-5xl sm:text-6xl font-serif font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {destination.name}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">{destination.description}</p>
        </div>
      </div>

      {/* Back */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8">
        <Link href="/destinations" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#c1440e] transition-colors">
          <ChevronLeft size={16} /> All Destinations
        </Link>
      </div>

      {/* Posts grid */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-8">
          <h2
            className="text-2xl font-serif font-bold text-gray-900 dark:text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {posts.length > 0 ? `Travel Guides for ${destination.name}` : `Coming Soon: ${destination.name}`}
          </h2>
          {posts.length > 0 && (
            <span className="inline-flex items-center gap-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-medium px-2.5 py-1 rounded-full">
              <FileText size={11} /> {posts.length} {posts.length === 1 ? 'guide' : 'guides'}
            </span>
          )}
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 dark:bg-gray-800 rounded-3xl">
            <span className="text-5xl block mb-4">{destination.flag}</span>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Guides coming soon!
            </h3>
            <p className="text-gray-400 max-w-md mx-auto">
              We're working on in-depth guides for {destination.name}. Subscribe to the newsletter to be first to know.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map(post => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>

      <Newsletter />
    </>
  );
}
