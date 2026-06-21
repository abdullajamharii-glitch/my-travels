import type { Metadata } from 'next';
import { getAllDestinations } from '@/data/destinations';
import DestinationCard from '@/components/DestinationCard';
import DestinationsFilter from '@/components/DestinationsFilter';

export const metadata: Metadata = {
  title: 'Destinations — Explore the World',
  description: 'Browse travel guides for 40+ countries across Asia, Europe, the Americas, Africa, and Oceania.',
};

export default function DestinationsPage() {
  const destinations = getAllDestinations();
  const regions = ['Asia', 'Europe', 'Americas', 'Africa', 'Oceania'];

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block text-sm font-medium text-[#c1440e] mb-3 uppercase tracking-widest">
            Explore
          </span>
          <h1
            className="text-5xl sm:text-6xl font-serif font-bold text-gray-900 dark:text-white mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Where to Next?
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Travel guides, photography, and honest stories from {destinations.length}+ destinations across 5 continents.
          </p>
        </div>
      </section>

      {/* Destinations grid with filter */}
      <DestinationsFilter destinations={destinations} regions={regions} />
    </>
  );
}
