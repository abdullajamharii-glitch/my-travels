import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Play, Star, TrendingUp, Globe } from 'lucide-react';
import PostCard from '@/components/PostCard';
import VideoCard from '@/components/VideoCard';
import Newsletter from '@/components/Newsletter';
import { getAllPosts, getFeaturedPosts } from '@/data/posts';
import { destinationScrollItems } from '@/data/destinations';
import { getAllVideos } from '@/data/videos';

export const metadata: Metadata = {
  title: 'My Travels — Travel Blog & Photography',
  description: 'Honest travel stories, photography, and practical guides from around the world. Explore destinations in Asia, Europe, Africa, and beyond.',
};

const featuredLogos = [
  'Condé Nast', 'Lonely Planet', 'National Geographic', 'Travel + Leisure', 'Forbes', 'BBC Travel',
];

export default function HomePage() {
  const allPosts = getAllPosts();
  const featuredPosts = getFeaturedPosts();
  const recentPosts = allPosts.slice(0, 6);
  const videos = getAllVideos();
  const featuredVideo = videos[0];
  const otherVideos = videos.slice(1, 4);

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=85"
            alt="Stunning mountain landscape at sunrise"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-20">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 text-white text-sm px-4 py-1.5 rounded-full mb-6 animate-fade-in">
            <MapPin size={14} className="text-amber-400" />
            <span>Currently exploring the world</span>
          </div>

          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6 animate-fade-in-up"
            style={{ fontFamily: "'Playfair Display', serif", animationDelay: '0.1s' }}
          >
            Every Journey<br />
            <span className="text-amber-400 italic">Tells a Story</span>
          </h1>

          <p
            className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            Real travel. Honest guides. Stunning photography. Join me as I explore the world's most
            extraordinary destinations — one adventure at a time.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            <Link
              href="/blog"
              id="hero-read-blog"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#c1440e] hover:bg-[#a33a0c] text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#c1440e]/30 hover:-translate-y-0.5"
            >
              Read the Blog <ArrowRight size={18} />
            </Link>
            <Link
              href="/videos"
              id="hero-watch-videos"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-xl transition-all duration-200"
            >
              <Play size={18} className="fill-white" /> Watch Videos
            </Link>
          </div>

          {/* Stats */}
          <div
            className="flex items-center justify-center gap-8 mt-16 animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            {[
              { label: 'Countries', value: '40+' },
              { label: 'Travel Guides', value: '120+' },
              { label: 'Monthly Readers', value: '200K+' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-white/60 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* ─── DESTINATION SCROLL ───────────────────────────────────────────── */}
      <section className="py-12 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              Where do you want to go?
            </h2>
            <Link href="/destinations" className="text-sm text-[#c1440e] hover:underline flex items-center gap-1">
              All destinations <ArrowRight size={14} />
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
            {destinationScrollItems.map((dest) => (
              <Link
                key={dest.slug}
                href={`/destinations/${dest.slug}`}
                className="flex-shrink-0 flex flex-col items-center gap-2 group"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-sm border-2 border-transparent group-hover:border-[#c1440e] group-hover:scale-110 transition-all duration-200 bg-gray-50 dark:bg-gray-800"
                >
                  {dest.flag}
                </div>
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400 group-hover:text-[#c1440e] transition-colors whitespace-nowrap">
                  {dest.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WORLD MAP / DESTINATIONS CTA ────────────────────────────────── */}
      <section className="py-20 bg-[#fdfaf6] dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#c1440e] mb-3">
                <Globe size={16} /> Explore the World
              </span>
              <h2
                className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                120+ Travel Guides<br />Across 40 Countries
              </h2>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8 text-lg">
                From budget backpacking routes to luxury escapes, every guide is written from personal
                experience — no fluff, just the real stuff.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {['Asia', 'Europe', 'Americas', 'Africa', 'Oceania'].map(region => (
                  <Link
                    key={region}
                    href={`/destinations?region=${region}`}
                    className="px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400 hover:border-[#c1440e] hover:text-[#c1440e] transition-colors"
                  >
                    {region}
                  </Link>
                ))}
              </div>
              <Link
                href="/destinations"
                id="destinations-cta"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-gray-900 dark:bg-white dark:text-gray-900 text-white rounded-xl font-semibold hover:bg-[#c1440e] dark:hover:bg-[#c1440e] dark:hover:text-white transition-colors duration-200"
              >
                Browse All Destinations <ArrowRight size={16} />
              </Link>
            </div>
            {/* Map visual */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=900&q=80"
                alt="World map travel destinations"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#c1440e]/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#c1440e]/10 flex items-center justify-center">
                    <TrendingUp size={20} className="text-[#c1440e]" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">New guides every week</div>
                    <div className="text-xs text-gray-500">Join 14,000+ readers getting them first</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED POSTS ───────────────────────────────────────────────── */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#c1440e] mb-2">
                <Star size={14} className="fill-[#c1440e]" /> Most Popular
              </span>
              <h2
                className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 dark:text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Readers' Favourites
              </h2>
            </div>
            <Link href="/blog" className="hidden sm:flex items-center gap-1 text-sm text-gray-500 hover:text-[#c1440e] transition-colors">
              View all posts <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── VIDEO SECTION ────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400 mb-2">
                <Play size={14} className="fill-amber-400" /> Latest Videos
              </span>
              <h2
                className="text-3xl sm:text-4xl font-serif font-bold text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Watch the Journey
              </h2>
            </div>
            <Link href="/videos" className="hidden sm:flex items-center gap-1 text-sm text-gray-400 hover:text-amber-400 transition-colors">
              All videos <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Featured large video */}
            <div className="lg:col-span-2">
              <VideoCard video={featuredVideo} featured />
            </div>
            {/* Side videos */}
            <div className="flex flex-col gap-4">
              {otherVideos.map((v) => (
                <a
                  key={v.id}
                  href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-3 bg-gray-800 hover:bg-gray-700 rounded-xl p-3 transition-colors"
                >
                  <div className="relative w-24 h-16 flex-shrink-0 rounded-lg overflow-hidden">
                    <Image src={v.thumbnail} alt={v.title} fill className="object-cover" sizes="96px" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-7 h-7 rounded-full bg-black/60 flex items-center justify-center">
                        <Play size={12} className="text-white fill-white ml-0.5" />
                      </div>
                    </div>
                    <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
                      {v.duration}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-white text-sm font-medium leading-snug line-clamp-2 group-hover:text-amber-400 transition-colors"
                      style={{ fontFamily: "'Playfair Display', serif" }}>
                      {v.title}
                    </h4>
                    <span className="text-xs text-gray-500 mt-1 block">{v.views} views</span>
                  </div>
                </a>
              ))}
              <Link
                href="/videos"
                className="flex items-center justify-center gap-2 py-3 border border-gray-700 hover:border-amber-400 hover:text-amber-400 text-gray-400 rounded-xl text-sm transition-colors"
              >
                View all videos <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── AS FEATURED ON ───────────────────────────────────────────────── */}
      <section className="py-14 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-center text-xs font-medium text-gray-400 uppercase tracking-widest mb-8">
            As Featured On
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {featuredLogos.map((logo) => (
              <span
                key={logo}
                className="text-lg font-semibold text-gray-300 dark:text-gray-600 hover:text-gray-500 dark:hover:text-gray-400 transition-colors cursor-default"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RECENT POSTS ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#fdfaf6] dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#c1440e] mb-2">
                <TrendingUp size={14} /> Recent Posts
              </span>
              <h2
                className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 dark:text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Fresh from the Road
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/blog"
              id="load-more-posts"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:border-[#c1440e] hover:text-[#c1440e] transition-all duration-200"
            >
              View All Posts <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER ───────────────────────────────────────────────────── */}
      <Newsletter />
    </>
  );
}
