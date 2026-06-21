import { Video } from '@/types';

export const videos: Video[] = [
  {
    id: '1',
    title: '24 Hours in Tokyo — A Day in the World\'s Most Electric City',
    thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    youtubeId: 'dQw4w9WgXcQ',
    duration: '18:42',
    category: 'Asia',
    date: '2024-11-01',
    views: '2.4M',
  },
  {
    id: '2',
    title: 'Bali in 7 Days — The Perfect Itinerary for First Timers',
    thumbnail: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    youtubeId: 'dQw4w9WgXcQ',
    duration: '24:15',
    category: 'Asia',
    date: '2024-10-10',
    views: '3.1M',
  },
  {
    id: '3',
    title: 'Iceland Ring Road — 8 Days Around the Island of Fire & Ice',
    thumbnail: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
    youtubeId: 'dQw4w9WgXcQ',
    duration: '31:08',
    category: 'Europe',
    date: '2024-09-05',
    views: '1.8M',
  },
  {
    id: '4',
    title: 'Morocco on a Budget — $50/Day Travel Guide',
    thumbnail: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&q=80',
    youtubeId: 'dQw4w9WgXcQ',
    duration: '22:30',
    category: 'Africa',
    date: '2024-08-18',
    views: '1.2M',
  },
  {
    id: '5',
    title: 'Paris Like a Local — Secret Spots You\'ve Never Seen',
    thumbnail: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&q=80',
    youtubeId: 'dQw4w9WgXcQ',
    duration: '19:55',
    category: 'Europe',
    date: '2024-07-22',
    views: '980K',
  },
  {
    id: '6',
    title: 'New York City Guide — Everything You Need to Know',
    thumbnail: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
    youtubeId: 'dQw4w9WgXcQ',
    duration: '27:43',
    category: 'Americas',
    date: '2024-06-30',
    views: '4.2M',
  },
];

export function getAllVideos(): Video[] {
  return videos;
}
