import { Post } from '@/types';

export const posts: Post[] = [
  {
    slug: 'ultimate-guide-bali',
    title: 'The Ultimate Guide to Bali: Hidden Temples & Rice Terraces',
    excerpt: 'Discover the spiritual heart of Bali beyond the tourist trail — from the emerald rice terraces of Tegalalang to ancient temples draped in mist at sunrise.',
    coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80',
    category: 'Asia',
    destination: 'bali',
    author: 'Alex Morgan',
    date: '2024-11-15',
    tags: ['bali', 'indonesia', 'temples', 'rice-terraces', 'spiritual'],
    featured: true,
    readTime: '12 min read',
  },
  {
    slug: 'tokyo-48-hours',
    title: '48 Hours in Tokyo: Neon Nights & Hidden Ramen Shops',
    excerpt: 'A whirlwind weekend in the world\'s most electric city — from the buzzing chaos of Shibuya crossing to quiet temple gardens and the best ramen you\'ll ever taste.',
    coverImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&q=80',
    category: 'Asia',
    destination: 'japan',
    author: 'Alex Morgan',
    date: '2024-10-22',
    tags: ['tokyo', 'japan', 'food', 'city', 'nightlife'],
    featured: true,
    readTime: '9 min read',
  },
  {
    slug: 'paris-off-the-beaten-path',
    title: 'Paris Beyond the Eiffel Tower: A Local\'s Secret Guide',
    excerpt: 'Skip the queues and discover the Paris that Parisians actually love — hidden courtyards, neighbourhood cafés, and the city\'s best-kept art galleries.',
    coverImage: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=1200&q=80',
    category: 'Europe',
    destination: 'france',
    author: 'Alex Morgan',
    date: '2024-09-08',
    tags: ['paris', 'france', 'culture', 'food', 'art'],
    featured: true,
    readTime: '11 min read',
  },
  {
    slug: 'morocco-medinas-magic',
    title: 'Lost in the Medinas of Morocco: Fez, Marrakech & Beyond',
    excerpt: 'A sensory journey through Morocco\'s ancient walled cities — labyrinthine souks, hand-painted ceramics, and the intoxicating scent of spices at every turn.',
    coverImage: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1200&q=80',
    category: 'Africa',
    destination: 'morocco',
    author: 'Alex Morgan',
    date: '2024-08-30',
    tags: ['morocco', 'medina', 'souk', 'culture', 'photography'],
    featured: false,
    readTime: '14 min read',
  },
  {
    slug: 'iceland-ring-road',
    title: 'Driving Iceland\'s Ring Road: Aurora Borealis & Midnight Sun',
    excerpt: 'Eight days around the edge of the world\'s most dramatic island — waterfalls, geysers, black sand beaches, and the surreal green curtains of the Northern Lights.',
    coverImage: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=80',
    category: 'Europe',
    destination: 'iceland',
    author: 'Alex Morgan',
    date: '2024-07-14',
    tags: ['iceland', 'northern-lights', 'road-trip', 'nature', 'adventure'],
    featured: false,
    readTime: '16 min read',
  },
  {
    slug: 'new-york-photographers-guide',
    title: 'New York Through a Lens: The Photographer\'s Ultimate Guide',
    excerpt: 'The city that never sleeps has endless frames waiting to be captured. Here are the spots, times, and tips that will transform your NYC photos from tourist to editorial.',
    coverImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200&q=80',
    category: 'Americas',
    destination: 'usa',
    author: 'Alex Morgan',
    date: '2024-06-20',
    tags: ['new-york', 'usa', 'photography', 'city', 'guide'],
    featured: false,
    readTime: '10 min read',
  },
  {
    slug: 'santorini-sunsets',
    title: 'Santorini Sunsets & Volcanic Beaches: The Complete Guide',
    excerpt: 'Beyond the iconic blue domes and honeymoon clichés lies a raw, dramatic island of volcanic beaches, ancient ruins, and sunsets that will genuinely take your breath away.',
    coverImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&q=80',
    category: 'Europe',
    destination: 'greece',
    author: 'Alex Morgan',
    date: '2024-05-18',
    tags: ['santorini', 'greece', 'islands', 'sunset', 'photography'],
    featured: false,
    readTime: '10 min read',
  },
  {
    slug: 'colombia-coffee-region',
    title: 'Colombia\'s Coffee Region: Where Every Cup Tells a Story',
    excerpt: 'Wander through colorful towns, hike through emerald coffee plantations, and discover the world\'s finest coffee in the hills of Eje Cafetero — Colombia\'s most charming region.',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    category: 'Americas',
    destination: 'colombia',
    author: 'Alex Morgan',
    date: '2024-04-10',
    tags: ['colombia', 'coffee', 'south-america', 'culture', 'nature'],
    featured: false,
    readTime: '13 min read',
  },
];

export function getAllPosts(): Post[] {
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getFeaturedPosts(): Post[] {
  return posts.filter(p => p.featured);
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find(p => p.slug === slug);
}

export function getPostsByDestination(destinationSlug: string): Post[] {
  return posts.filter(p => p.destination === destinationSlug);
}

export function getPostsByCategory(category: string): Post[] {
  return posts.filter(p => p.category.toLowerCase() === category.toLowerCase());
}

export function getRelatedPosts(currentSlug: string, destination: string, category: string, limit = 3): Post[] {
  return posts
    .filter(p => p.slug !== currentSlug && (p.destination === destination || p.category === category))
    .slice(0, limit);
}
