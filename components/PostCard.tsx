import Link from 'next/link';
import Image from 'next/image';
import { Post } from '@/types';
import CategoryBadge from './CategoryBadge';
import { Calendar, Clock } from 'lucide-react';

interface PostCardProps {
  post: Post;
  size?: 'default' | 'large' | 'compact';
}

export default function PostCard({ post, size = 'default' }: PostCardProps) {
  const isLarge = size === 'large';
  const isCompact = size === 'compact';

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article className="card-hover rounded-2xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm hover:shadow-xl transition-all duration-300">
        {/* Image */}
        <div className={`img-zoom relative w-full ${isLarge ? 'h-72 sm:h-96' : isCompact ? 'h-44' : 'h-56'} bg-gray-100 dark:bg-gray-700`}>
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Category overlay */}
          <div className="absolute top-3 left-3">
            <CategoryBadge category={post.category} />
          </div>
        </div>

        {/* Content */}
        <div className={`p-${isCompact ? '4' : '5'}`} style={{ padding: isCompact ? '1rem' : '1.25rem' }}>
          <h3
            className={`font-serif font-semibold text-gray-900 dark:text-white group-hover:text-[#c1440e] dark:group-hover:text-[#e07a3b] transition-colors duration-200 leading-snug mb-2 ${
              isLarge ? 'text-2xl' : isCompact ? 'text-base' : 'text-lg'
            }`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {post.title}
          </h3>

          {!isCompact && (
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2">
              {post.excerpt}
            </p>
          )}

          {/* Meta */}
          <div className="flex items-center gap-3 text-xs text-gray-400 dark:text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar size={12} />
              <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <span>·</span>
            <div className="flex items-center gap-1">
              <Clock size={12} />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
