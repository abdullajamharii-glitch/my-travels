import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Newsletter from '@/components/Newsletter';
import { MapPin, Camera, Globe, Link2, Play, Share2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About — My Travels',
  description: 'The story behind My Travels — who I am, why I travel, and what drives me to share these stories.',
};

const stats = [
  { label: 'Countries Visited', value: '40+' },
  { label: 'Blog Posts', value: '120+' },
  { label: 'Years Travelling', value: '8' },
  { label: 'Monthly Readers', value: '200K+' },
];

const gear = [
  { name: 'Sony A7IV', category: 'Camera' },
  { name: 'Sony 24-70mm f/2.8', category: 'Lens' },
  { name: 'DJI Mini 4 Pro', category: 'Drone' },
  { name: 'Peak Design Backpack', category: 'Bag' },
  { name: 'GoPro Hero 12', category: 'Action Cam' },
  { name: 'Rode VideoMicro', category: 'Audio' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 overflow-hidden bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-sm font-medium text-[#c1440e] mb-4 uppercase tracking-widest">
                Hey there, I'm
              </span>
              <h1
                className="text-5xl sm:text-6xl font-serif font-bold text-gray-900 dark:text-white mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Alex Morgan,<br />
                <span className="text-[#c1440e] italic">the Wanderer</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                I'm a solo traveller, photographer, and storyteller who left a corporate job in 2016
                to see the world — and never looked back. Since then, I've visited 40+ countries on
                every continent, living out of a single backpack and chasing light, culture, and connection.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                This blog is my honest travel diary — no sponsored fluff, no perfect Instagram moments.
                Just real experiences, practical advice, and the kind of stories that make you want to
                book a one-way flight.
              </p>
              <div className="flex flex-wrap gap-4 items-center">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#c1440e] text-white font-semibold rounded-xl hover:bg-[#a33a0c] transition-colors"
                >
                  Read My Stories <ArrowRight size={16} />
                </Link>
                <div className="flex items-center gap-3">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                    className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-[#c1440e] hover:border-[#c1440e] transition-colors">
                    <Link2 size={18} />
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                    className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-[#c1440e] hover:border-[#c1440e] transition-colors">
                    <Play size={18} />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"
                    className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-[#c1440e] hover:border-[#c1440e] transition-colors">
                    <Share2 size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* Photo */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
                <Image
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
                  alt="Alex Morgan travel blogger on a mountain"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              {/* Floating location badge */}
              <div className="absolute -bottom-5 -left-5 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <MapPin size={18} className="text-[#c1440e]" />
                </div>
                <div>
                  <div className="text-xs text-gray-400">Currently in</div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">Bali, Indonesia 🇮🇩</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-16 bg-[#c1440e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-[#fdfaf6] dark:bg-gray-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2
            className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            My Story
          </h2>
          <div className="prose-travel">
            <p>
              It started with a one-way ticket to Southeast Asia in 2016. I had a steady job, a
              comfortable life, and absolutely zero idea what I was doing. I also had a Canon DSLR,
              a dog-eared copy of Lonely Planet Thailand, and a growing feeling that I needed to see
              more of the world before I couldn't.
            </p>
            <p>
              Three months became six. Six became a year. That year became eight, and somehow along
              the way, I started writing — first just for myself, to remember the details: the smell
              of a morning market in Chiang Mai, the exact light quality at Angkor Wat just before
              sunrise, the name of the kind stranger who showed me the way.
            </p>
            <blockquote>
              "The world is a book, and those who do not travel read only one page." — Saint Augustine
            </blockquote>
            <p>
              My Travels grew out of those notes. I wanted to share not just the 'what' but the
              'how' — how to find the places no one writes about, how to connect with locals, how
              to travel sustainably and mindfully. And yes, how to take better photos while you're at it.
            </p>
            <p>
              Every guide I publish is based on personal experience. I pay my own way, I stay in
              places I'd genuinely recommend to a friend, and I tell you the truth about the bad
              days too — because they're part of the story.
            </p>
          </div>
        </div>
      </section>

      {/* Gear */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <Camera size={28} className="text-[#c1440e] mx-auto mb-3" />
            <h2
              className="text-2xl font-serif font-bold text-gray-900 dark:text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What's in My Bag
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">The gear I actually use and trust on the road.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {gear.map(item => (
              <div key={item.name} className="p-4 border border-gray-100 dark:border-gray-800 rounded-2xl hover:border-[#c1440e] transition-colors">
                <div className="text-xs text-[#c1440e] font-medium uppercase tracking-wide mb-1">{item.category}</div>
                <div className="font-semibold text-gray-900 dark:text-white text-sm">{item.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
