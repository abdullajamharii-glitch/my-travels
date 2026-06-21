import { Destination } from '@/types';

export const destinations: Destination[] = [
  // Asia
  {
    name: 'Bali, Indonesia',
    slug: 'bali',
    region: 'Asia',
    flag: '🇮🇩',
    coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    postCount: 1,
    description: 'The Island of the Gods — where ancient temples meet lush rice terraces and vibrant surf culture.',
  },
  {
    name: 'Japan',
    slug: 'japan',
    region: 'Asia',
    flag: '🇯🇵',
    coverImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    postCount: 1,
    description: 'A mesmerizing blend of ultra-modern cities, ancient traditions, and breathtaking natural landscapes.',
  },
  {
    name: 'Thailand',
    slug: 'thailand',
    region: 'Asia',
    flag: '🇹🇭',
    coverImage: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80',
    postCount: 0,
    description: 'Golden temples, turquoise waters, and the most welcoming smiles in Southeast Asia.',
  },
  {
    name: 'Vietnam',
    slug: 'vietnam',
    region: 'Asia',
    flag: '🇻🇳',
    coverImage: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80',
    postCount: 0,
    description: 'A country of staggering natural beauty and rich cultural heritage from north to south.',
  },
  // Europe
  {
    name: 'France',
    slug: 'france',
    region: 'Europe',
    flag: '🇫🇷',
    coverImage: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&q=80',
    postCount: 1,
    description: 'Art, cuisine, fashion, and architecture — France is the ultimate European destination.',
  },
  {
    name: 'Iceland',
    slug: 'iceland',
    region: 'Europe',
    flag: '🇮🇸',
    coverImage: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
    postCount: 1,
    description: 'Land of fire and ice — where glaciers, volcanoes, and the Northern Lights collide.',
  },
  {
    name: 'Greece',
    slug: 'greece',
    region: 'Europe',
    flag: '🇬🇷',
    coverImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80',
    postCount: 1,
    description: 'Ancient ruins, sun-drenched islands, and the bluest waters of the Mediterranean.',
  },
  {
    name: 'Italy',
    slug: 'italy',
    region: 'Europe',
    flag: '🇮🇹',
    coverImage: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80',
    postCount: 0,
    description: 'La dolce vita — art, history, pasta, and piazzas that make life worth living.',
  },
  // Americas
  {
    name: 'USA',
    slug: 'usa',
    region: 'Americas',
    flag: '🇺🇸',
    coverImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
    postCount: 1,
    description: 'From Manhattan skyscrapers to Utah canyon lands — America\'s diversity is unmatched.',
  },
  {
    name: 'Colombia',
    slug: 'colombia',
    region: 'Americas',
    flag: '🇨🇴',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    postCount: 1,
    description: 'A revelation of color, culture, and warmth — South America\'s most underrated gem.',
  },
  {
    name: 'Peru',
    slug: 'peru',
    region: 'Americas',
    flag: '🇵🇪',
    coverImage: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800&q=80',
    postCount: 0,
    description: 'Machu Picchu, the Amazon, and world-class gastronomy in one extraordinary country.',
  },
  // Africa
  {
    name: 'Morocco',
    slug: 'morocco',
    region: 'Africa',
    flag: '🇲🇦',
    coverImage: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&q=80',
    postCount: 1,
    description: 'A kaleidoscope of ancient medinas, Saharan dunes, and vibrant Berber culture.',
  },
  {
    name: 'Tanzania',
    slug: 'tanzania',
    region: 'Africa',
    flag: '🇹🇿',
    coverImage: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80',
    postCount: 0,
    description: 'Serengeti sunsets, Kilimanjaro clouds, and the Great Migration — Africa at its finest.',
  },
  // Oceania
  {
    name: 'New Zealand',
    slug: 'new-zealand',
    region: 'Oceania',
    flag: '🇳🇿',
    coverImage: 'https://images.unsplash.com/photo-1469521669194-babb45599def?w=800&q=80',
    postCount: 0,
    description: 'Jaw-dropping fjords, rolling green hills, and some of the world\'s best adventure sports.',
  },
];

export function getAllDestinations(): Destination[] {
  return destinations;
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find(d => d.slug === slug);
}

export function getDestinationsByRegion(region: string): Destination[] {
  return destinations.filter(d => d.region === region);
}

export const regions = ['Asia', 'Europe', 'Americas', 'Africa', 'Oceania', 'Middle East'] as const;

export const destinationScrollItems = [
  { name: 'Bali', slug: 'bali', flag: '🇮🇩', color: '#16a34a' },
  { name: 'Japan', slug: 'japan', flag: '🇯🇵', color: '#dc2626' },
  { name: 'France', slug: 'france', flag: '🇫🇷', color: '#2563eb' },
  { name: 'Iceland', slug: 'iceland', flag: '🇮🇸', color: '#0891b2' },
  { name: 'Greece', slug: 'greece', flag: '🇬🇷', color: '#1d4ed8' },
  { name: 'Morocco', slug: 'morocco', flag: '🇲🇦', color: '#c2410c' },
  { name: 'Thailand', slug: 'thailand', flag: '🇹🇭', color: '#9333ea' },
  { name: 'Colombia', slug: 'colombia', flag: '🇨🇴', color: '#ca8a04' },
  { name: 'Peru', slug: 'peru', flag: '🇵🇪', color: '#dc2626' },
  { name: 'USA', slug: 'usa', flag: '🇺🇸', color: '#1d4ed8' },
  { name: 'New Zealand', slug: 'new-zealand', flag: '🇳🇿', color: '#059669' },
  { name: 'Vietnam', slug: 'vietnam', flag: '🇻🇳', color: '#dc2626' },
  { name: 'Italy', slug: 'italy', flag: '🇮🇹', color: '#16a34a' },
  { name: 'Tanzania', slug: 'tanzania', flag: '🇹🇿', color: '#ca8a04' },
];
