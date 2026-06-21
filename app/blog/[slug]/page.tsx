import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/data/posts';
import CategoryBadge from '@/components/CategoryBadge';
import PostCard from '@/components/PostCard';
import Newsletter from '@/components/Newsletter';
import { Calendar, Clock, User, ChevronLeft, Quote } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage, width: 1200, height: 630 }],
    },
  };
}

// Sample rich content sections per post
const postContent: Record<string, { toc: string[]; sections: { heading: string; body: string; quote?: string }[] }> = {
  'ultimate-guide-bali': {
    toc: ['Getting There', 'When to Visit', 'The Rice Terraces', 'Must-See Temples', 'Where to Stay', 'Food & Drink', 'Practical Tips'],
    sections: [
      {
        heading: 'Getting There',
        body: "Bali's Ngurah Rai International Airport (DPS) is well-connected to major Asian hubs and increasingly to Europe and Australia. Budget carriers like AirAsia and Scoot make it surprisingly affordable from most Asian cities. From the airport, a fixed-rate taxi or a Grab (the local ride-share) will take you to most southern areas in 30–60 minutes, depending on traffic.",
      },
      {
        heading: 'When to Visit',
        body: "Bali has two seasons: dry (April–September) and wet (October–March). The dry season is peak time — expect crowds and higher prices, but perfect blue skies. I visited in May and it was ideal. If you want fewer tourists and don't mind occasional afternoon showers, shoulder months like April or October are sweet spots.",
        quote: "Bali in the early morning, before the tourists wake, is a completely different island — sacred, quiet, and utterly breathtaking.",
      },
      {
        heading: 'The Rice Terraces of Tegalalang',
        body: "No trip to Bali is complete without the iconic rice terraces. Tegalalang, just north of Ubud, is the most famous — and yes, it's worth the hype. Arrive before 7am to beat the selfie-stick crowds and experience the terraces in ethereal morning mist. The subak irrigation system, a UNESCO World Heritage site, has been sustaining these emerald fields for over a thousand years.",
      },
      {
        heading: 'Must-See Temples',
        body: "Tanah Lot, perched on a sea rock at sunset, is a photographer's dream. Besakih — the 'Mother Temple' on the slopes of Mount Agung — is Bali's most sacred complex. Tirta Empul has pools where Balinese Hindus perform purification rituals. Bring a sarong to all temples (many lend them for free at the entrance) and dress respectfully.",
      },
    ],
  },
};

const defaultContent = {
  toc: ['Introduction', 'Getting There', 'Top Highlights', 'Where to Stay', 'Food & Drink', 'Practical Tips'],
  sections: [
    {
      heading: 'Introduction',
      body: "Every great journey begins with a single step — and this destination has been on my list for years. After finally making it here, I can say with confidence: it exceeded every expectation. The people, the food, the landscapes, and the culture all conspired to create one of the most memorable trips of my life.",
      quote: "Travel is the only thing you buy that makes you richer.",
    },
    {
      heading: 'Getting There',
      body: "Getting here is easier than you might think. Direct flights connect most major hubs, and local transport is reliable and affordable. I recommend booking accommodation in advance for peak seasons, but outside those windows you'll find excellent last-minute deals. Allow yourself at least 5–7 days to truly soak in what this destination has to offer.",
    },
    {
      heading: 'Top Highlights',
      body: "The highlights here are genuinely world-class. Whether you're drawn by history, nature, food, or architecture, there's something that will stop you in your tracks. I kept a running list of 'moments' during this trip — and it filled three pages of my notebook. That's a good sign. The secret is to slow down, wander without a fixed itinerary, and let the place reveal itself to you.",
    },
    {
      heading: 'Where to Stay',
      body: "Accommodation ranges from budget guesthouses to boutique luxury hotels, all offering excellent value. I stayed in a locally-owned boutique property and it transformed my experience — the owners became impromptu guides, recommending their favourite neighbourhood spots that no travel blog had ever mentioned. Seek out locally-owned places whenever possible.",
    },
    {
      heading: 'Practical Tips',
      body: "A few things I wish I'd known beforehand: download offline maps before you arrive, carry local currency for markets and street food, and learn five words in the local language — locals will love you for it. Respect local customs, especially around religious sites, and always ask permission before photographing people.",
    },
  ],
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, post.destination, post.category, 3);
  const content = postContent[slug] || defaultContent;

  return (
    <>
      {/* Hero */}
      <div className="relative h-[60vh] sm:h-[75vh] overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
        <div className="absolute inset-0 flex flex-col justify-end pb-12 px-4 sm:px-8 max-w-4xl mx-auto w-full left-0 right-0">
          <CategoryBadge category={post.category} size="md" />
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mt-4 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-4 text-white/70 text-sm">
            <div className="flex items-center gap-1.5">
              <User size={14} />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar size={14} />
              <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Back link */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#c1440e] transition-colors">
          <ChevronLeft size={16} /> Back to Blog
        </Link>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex gap-12">
          {/* Main content */}
          <article className="flex-1 min-w-0 prose-travel">
            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed border-l-4 border-[#c1440e] pl-5 mb-10 font-serif italic">
              {post.excerpt}
            </p>

            {content.sections.map((section, i) => (
              <div key={i} id={`section-${i}`}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
                {section.quote && (
                  <blockquote>
                    <Quote size={20} className="inline mr-2 text-[#c1440e]" />
                    {section.quote}
                  </blockquote>
                )}
              </div>
            ))}

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
              {post.tags.map(tag => (
                <span key={tag} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Author box */}
            <div className="mt-10 p-6 bg-amber-50 dark:bg-gray-800 rounded-2xl flex gap-4 items-start">
              <div className="w-14 h-14 rounded-full bg-[#c1440e] flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                {post.author.charAt(0)}
              </div>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">{post.author}</div>
                <div className="text-sm text-gray-500 mt-0.5">Solo traveller, photographer & storyteller. Exploring the world one honest guide at a time.</div>
              </div>
            </div>
          </article>

          {/* Sidebar — TOC (sticky on desktop) */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                  In This Guide
                </h3>
                <nav className="space-y-2">
                  {content.toc.map((item, i) => (
                    <a
                      key={i}
                      href={`#section-${i}`}
                      className="block text-sm text-gray-500 dark:text-gray-400 hover:text-[#c1440e] dark:hover:text-[#e07a3b] transition-colors py-0.5"
                    >
                      {item}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Quick info */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                  Quick Info
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Region</span>
                    <span className="text-gray-700 dark:text-gray-300 font-medium">{post.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Read time</span>
                    <span className="text-gray-700 dark:text-gray-300 font-medium">{post.readTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Published</span>
                    <span className="text-gray-700 dark:text-gray-300 font-medium">
                      {new Date(post.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/destinations/${post.destination}`}
                  className="mt-5 block w-full text-center py-2.5 bg-[#c1440e] text-white text-sm font-medium rounded-xl hover:bg-[#a33a0c] transition-colors"
                >
                  More from {post.destination.charAt(0).toUpperCase() + post.destination.slice(1)}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-16 bg-[#fdfaf6] dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2
              className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map(p => <PostCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}

      <Newsletter />
    </>
  );
}
