import Link from 'next/link';
import Image from 'next/image';
import { Destination } from '@/types';
import { FileText } from 'lucide-react';

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link href={`/destinations/${destination.slug}`} className="group block">
      <article className="card-hover relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 aspect-[4/3]">
        {/* Background image */}
        <div className="img-zoom absolute inset-0">
          <Image
            src={destination.coverImage}
            alt={destination.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-3xl mb-2 block">{destination.flag}</span>
              <h3
                className="text-white font-serif font-semibold text-xl leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {destination.name}
              </h3>
              <span className="text-xs text-gray-300 mt-0.5 block">{destination.region}</span>
            </div>
            {destination.postCount > 0 && (
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-2.5 py-1 text-white text-xs">
                <FileText size={11} />
                <span>{destination.postCount} {destination.postCount === 1 ? 'guide' : 'guides'}</span>
              </div>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
