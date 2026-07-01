import React from 'react';
import perfume1 from '../assets/perfume_1.png';
import perfume2 from '../assets/perfume_2.png';
import perfume5 from '../assets/perfume_5.png';
import perfume6 from '../assets/perfume_6.jpg';
import perfume7 from '../assets/perfume_7.jpg';
import perfume8 from '../assets/perfume_8.png';

interface Collection {
  name: string;
  tagline: string;
  season: string;
  count: number;
  image: string;
  accent: string;
}

const collections: Collection[] = [
  {
    name: 'Romantic Wish',
    tagline: 'Sentuhan manis Freesia dan kesegaran Timun yang romantis.',
    season: 'Feminine Sweet',
    count: 1,
    image: perfume5,
    accent: '#f9a8d4',
  },
  {
    name: 'Selena Gomez',
    tagline: 'Kombinasi buah Raspberry, Peach, dan Vanilla yang manis nan sensual.',
    season: 'Elegant Sweet',
    count: 1,
    image: perfume6,
    accent: '#a855f7',
  },
  {
    name: 'Pink Chiffon',
    tagline: 'Kelembutan Wild Berries, Tiare Flower, dan hangatnya Coconut.',
    season: 'Soft Floral',
    count: 1,
    image: perfume7,
    accent: '#ec4899',
  },
  {
    name: 'Dunhill Blue',
    tagline: 'Aroma maskulin segar dari perpaduan Citrus, notes Laut, dan Sandalwood.',
    season: 'Fresh Sporty',
    count: 1,
    image: perfume8,
    accent: '#3b82f6',
  },
  {
    name: 'Jaguar Blue',
    tagline: 'Keharuman aromatik maskulin dengan notes Lavender, Basil, dan Amber.',
    season: 'Executive Clean',
    count: 1,
    image: perfume1,
    accent: '#1d4ed8',
  },
  {
    name: 'Aigner Blue',
    tagline: 'Kesegaran Lemon dan Ginger yang dipadukan dengan kemewahan Leather.',
    season: 'Exclusive Bold',
    count: 1,
    image: perfume2,
    accent: '#22d3ee',
  },
];

const CollectionsPanel: React.FC = () => {
  return (
    <div className="p-6 md:p-10">
      <div className="mb-6">
        <p className="text-white/40 text-xs uppercase tracking-[0.3em] mb-2">Curated Lines</p>
        <h2
          className="text-3xl md:text-4xl text-white"
          style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}
        >
          Fragrance Collections
        </h2>
        <p className="text-white/50 text-sm mt-2">
          Koleksi aroma pilihan terbaik untuk setiap momen berharga Anda.
        </p>
      </div>

      {/* Horizontal scroll container */}
      <div
        className="flex gap-4 overflow-x-auto pb-4 scroll-snap-x"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>
        {collections.map((col, i) => (
          <div
            key={i}
            className="scroll-snap-start flex-shrink-0 w-[200px] max-w-[240px] glass-card rounded-2xl overflow-hidden group cursor-pointer hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={col.image}
                alt={col.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute top-3 left-3">
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-medium border"
                  style={{
                    color: col.accent,
                    borderColor: `${col.accent}40`,
                    background: `${col.accent}15`,
                  }}
                >
                  {col.season}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white/40 text-[10px] uppercase tracking-widest mb-0.5">
                  Best Seller
                </p>
                <h3
                  className="text-white text-sm font-semibold leading-tight"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                >
                  {col.name}
                </h3>
              </div>
            </div>
            <div className="p-3">
              <p className="text-white/50 text-xs leading-relaxed mb-3 h-12 overflow-hidden">{col.tagline}</p>
              <a
                href={`https://wa.me/6281260870529?text=Halo%20Iqbal%20Parfum%2C%20saya%20ingin%20memesan%20varian%20${encodeURIComponent(col.name)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2 rounded-xl text-xs font-medium text-center transition-all duration-300"
                style={{
                  color: col.accent,
                  border: `1px solid ${col.accent}40`,
                  background: `${col.accent}10`,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.background = `${col.accent}25`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.background = `${col.accent}10`;
                }}
              >
                Pesan Sekarang →
              </a>
            </div>
          </div>
        ))}
      </div>

      <p className="text-white/20 text-xs text-center mt-2 md:hidden">
        ← Geser untuk melihat koleksi →
      </p>
    </div>
  );
};

export default CollectionsPanel;
