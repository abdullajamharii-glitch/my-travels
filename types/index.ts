export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  category: string;
  destination: string;
  author: string;
  date: string;
  tags: string[];
  featured: boolean;
  readTime: string;
  content?: string;
}

export interface Destination {
  name: string;
  slug: string;
  region: 'Asia' | 'Europe' | 'Americas' | 'Africa' | 'Oceania' | 'Middle East';
  flag: string;
  coverImage: string;
  postCount: number;
  description: string;
}

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  youtubeId: string;
  duration: string;
  category: string;
  date: string;
  views: string;
}
