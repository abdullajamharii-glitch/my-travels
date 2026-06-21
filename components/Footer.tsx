import Link from 'next/link';
import { Link2, Play, Share2, Heart } from 'lucide-react';

const footerLinks = {
  'Popular Itineraries': [
    { label: '7 Days in Bali', href: '/blog/ultimate-guide-bali' },
    { label: '48 Hours in Tokyo', href: '/blog/tokyo-48-hours' },
    { label: 'Iceland Ring Road', href: '/blog/iceland-ring-road' },
    { label: 'Morocco Medinas', href: '/blog/morocco-medinas-magic' },
    { label: 'Paris Hidden Gems', href: '/blog/paris-off-the-beaten-path' },
  ],
  'Top Destinations': [
    { label: 'Bali, Indonesia', href: '/destinations/bali' },
    { label: 'Japan', href: '/destinations/japan' },
    { label: 'France', href: '/destinations/france' },
    { label: 'Iceland', href: '/destinations/iceland' },
    { label: 'Morocco', href: '/destinations/morocco' },
  ],
  'About': [
    { label: 'About Me', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Videos', href: '/videos' },
    { label: 'All Destinations', href: '/destinations' },
    { label: 'Blog', href: '/blog' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="pt-16 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="w-9 h-9 rounded-full bg-[#c1440e] flex items-center justify-center text-white font-bold text-base">
                MT
              </div>
              <span
                className="font-serif font-semibold text-xl text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                My Travels
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Sharing honest travel stories, photography, and guides from around the world. Let's explore together.
            </p>
            {/* Social */}
            <div className="flex items-center gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#c1440e] hover:text-white transition-all duration-200">
                <Link2 size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#c1440e] hover:text-white transition-all duration-200">
                <Play size={16} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"
                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#c1440e] hover:text-white transition-all duration-200">
                <Share2 size={16} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-[#e07a3b] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} My Travels. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 flex items-center gap-1">
            Made with <Heart size={12} className="text-[#c1440e] fill-[#c1440e]" /> for the love of travel
          </p>
        </div>
      </div>
    </footer>
  );
}
