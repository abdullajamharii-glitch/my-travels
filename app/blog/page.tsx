import type { Metadata } from 'next';
import { getAllPosts } from '@/data/posts';
import BlogSearch from '@/components/BlogSearch';

export const metadata: Metadata = {
  title: 'Blog — Travel Stories & Guides',
  description: 'Explore all travel stories, destination guides, and photography tips from around the world.',
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = ['All', 'Asia', 'Europe', 'Americas', 'Africa', 'Oceania'];

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block text-sm font-medium text-[#c1440e] mb-3 uppercase tracking-widest">
            The Blog
          </span>
          <h1
            className="text-5xl sm:text-6xl font-serif font-bold text-gray-900 dark:text-white mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Travel Stories & Guides
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Honest, first-hand travel guides and stories from 40+ countries. Find your next adventure.
          </p>
        </div>
      </section>

      {/* Search + Filter */}
      <BlogSearch posts={posts} categories={categories} />
    </>
  );
}
