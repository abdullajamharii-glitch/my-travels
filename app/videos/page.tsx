import type { Metadata } from 'next';
import { getAllVideos } from '@/data/videos';
import VideoCard from '@/components/VideoCard';
import Newsletter from '@/components/Newsletter';
import { Play } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Videos — Watch My Travels',
  description: 'Watch travel vlogs, destination guides, and photography tips from 40+ countries.',
};

export default function VideosPage() {
  const videos = getAllVideos();
  const categories = ['All', 'Asia', 'Europe', 'Americas', 'Africa'];

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#c1440e]/20 mb-6">
            <Play size={24} className="text-[#c1440e] fill-[#c1440e]" />
          </div>
          <h1
            className="text-5xl sm:text-6xl font-serif font-bold text-white mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Watch the Journey
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Travel vlogs, destination guides, and photography tips — new videos every week.
          </p>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            id="subscribe-youtube"
            className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-colors"
          >
            <Play size={20} className="fill-white" /> Subscribe on YouTube
          </a>
        </div>
      </section>

      {/* Videos grid */}
      <section className="py-16 bg-[#fdfaf6] dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Stats row */}
          <div className="flex flex-wrap gap-6 mb-12 justify-center">
            {[
              { label: 'Videos', value: `${videos.length}+` },
              { label: 'Subscribers', value: '85K+' },
              { label: 'Total Views', value: '12M+' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</div>
                <div className="text-sm text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map(video => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
