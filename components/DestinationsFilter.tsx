'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import DestinationCard from '@/components/DestinationCard';
import { Destination } from '@/types';
import { Suspense } from 'react';

interface DestinationsFilterProps {
  destinations: Destination[];
  regions: string[];
}

function FilterContent({ destinations, regions }: DestinationsFilterProps) {
  const searchParams = useSearchParams();
  const initialRegion = searchParams.get('region') || 'All';
  const [activeRegion, setActiveRegion] = useState(initialRegion);

  const filtered = useMemo(() => {
    if (activeRegion === 'All') return destinations;
    return destinations.filter(d => d.region === activeRegion);
  }, [destinations, activeRegion]);

  // Group by region
  const grouped = useMemo(() => {
    if (activeRegion !== 'All') {
      return { [activeRegion]: filtered };
    }
    return regions.reduce((acc, region) => {
      const items = destinations.filter(d => d.region === region);
      if (items.length > 0) acc[region] = items;
      return acc;
    }, {} as Record<string, Destination[]>);
  }, [filtered, destinations, activeRegion, regions]);

  return (
    <section className="py-10 bg-[#fdfaf6] dark:bg-gray-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Region pills */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {['All', ...regions].map(region => (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeRegion === region
                  ? 'bg-[#c1440e] text-white shadow-md'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-[#c1440e] hover:text-[#c1440e]'
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {/* Grouped grid */}
        {Object.entries(grouped).map(([region, items]) => (
          <div key={region} className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <h2
                className="text-2xl font-serif font-bold text-gray-900 dark:text-white"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {region}
              </h2>
              <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
              <span className="text-sm text-gray-400">{items.length} destinations</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {items.map(d => (
                <DestinationCard key={d.slug} destination={d} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function DestinationsFilter(props: DestinationsFilterProps) {
  return (
    <Suspense fallback={<div className="py-20 text-center text-gray-400">Loading…</div>}>
      <FilterContent {...props} />
    </Suspense>
  );
}
