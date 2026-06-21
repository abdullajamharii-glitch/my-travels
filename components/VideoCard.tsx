import Image from 'next/image';
import { Video } from '@/types';
import { Play, Clock, Eye } from 'lucide-react';

interface VideoCardProps {
  video: Video;
  featured?: boolean;
}

export default function VideoCard({ video, featured = false }: VideoCardProps) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <article className={`card-hover rounded-2xl overflow-hidden bg-white dark:bg-gray-800 shadow-sm hover:shadow-xl transition-all duration-300`}>
        {/* Thumbnail */}
        <div className={`img-zoom relative w-full ${featured ? 'h-72 sm:h-96' : 'h-48'} bg-gray-100 dark:bg-gray-700`}>
          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Play overlay */}
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center shadow-xl scale-90 group-hover:scale-100 transition-transform duration-300">
              <Play size={24} className="text-[#c1440e] fill-[#c1440e] ml-1" />
            </div>
          </div>
          {/* Duration badge */}
          <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs font-medium px-2 py-0.5 rounded">
            {video.duration}
          </div>
          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-[#c1440e] text-white text-xs font-medium px-2.5 py-1 rounded-full">
              {video.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3
            className={`font-serif font-semibold text-gray-900 dark:text-white group-hover:text-[#c1440e] dark:group-hover:text-[#e07a3b] transition-colors leading-snug mb-2 ${
              featured ? 'text-xl' : 'text-base'
            }`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {video.title}
          </h3>
          <div className="flex items-center gap-3 text-xs text-gray-400 dark:text-gray-500">
            <div className="flex items-center gap-1">
              <Eye size={12} />
              <span>{video.views} views</span>
            </div>
            <span>·</span>
            <div className="flex items-center gap-1">
              <Clock size={12} />
              <span>{video.duration}</span>
            </div>
          </div>
        </div>
      </article>
    </a>
  );
}
