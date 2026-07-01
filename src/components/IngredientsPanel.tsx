import React from 'react';
import perfume3 from '../assets/perfume_3.png';
import perfume4 from '../assets/perfume_4.png';
import perfume5 from '../assets/perfume_5.png';
import perfume6 from '../assets/perfume_6.jpg';
import perfume7 from '../assets/perfume_7.jpg';
import perfume8 from '../assets/perfume_8.png';

interface Ingredient {
  name: string;
  origin: string;
  family: string;
  description: string;
  image: string;
  rarity: 'Common' | 'Rare' | 'Ultra Rare';
  accentColor: string;
}

const ingredients: Ingredient[] = [
  {
    name: 'Taylor Swift',
    origin: 'Celebrity Series',
    family: 'Fruity Floral',
    description: 'Perpaduan raspberry, peach, honeysuckle, dan vanilla orchid yang manis, ceria, dan anggun.',
    image: perfume3,
    rarity: 'Rare',
    accentColor: '#f9a8d4',
  },
  {
    name: 'Ysl Black Opium',
    origin: 'Premium Import',
    family: 'Vanilla / Coffee',
    description: 'Aroma kopi yang kaya dipadukan dengan manisnya vanilla dan kehangatan patchouli yang sensual.',
    image: perfume4,
    rarity: 'Ultra Rare',
    accentColor: '#fbbf24',
  },
  {
    name: 'Romantic Wish',
    origin: 'Feminine Sweet',
    family: 'Freesia / Cucumber',
    description: 'Kesegaran timun berpadu manis dengan bunga freesia, memberikan sensasi romantis yang segar.',
    image: perfume5,
    rarity: 'Rare',
    accentColor: '#f97316',
  },
  {
    name: 'Selena Gomez',
    origin: 'Elegant Sweet',
    family: 'Fruity Gourmand',
    description: 'Kombinasi manis buah raspberry, peach, dan vanilla yang hangat nan menggoda.',
    image: perfume6,
    rarity: 'Ultra Rare',
    accentColor: '#22d3ee',
  },
  {
    name: 'Pink Chiffon',
    origin: 'Soft Floral',
    family: 'Sweet Berries',
    description: 'Sentuhan lembut kelopak bunga tiare, coconut, dan kelezatan wild berries yang feminim.',
    image: perfume7,
    rarity: 'Rare',
    accentColor: '#f43f5e',
  },
  {
    name: 'Dunhill Blue',
    origin: 'Fresh Sporty',
    family: 'Citrus / Woody',
    description: 'Aroma maskulin segar yang memadukan citrus, aroma laut, dan ketegasan sandalwood.',
    image: perfume8,
    rarity: 'Rare',
    accentColor: '#818cf8',
  },
];

const rarityColors = {
  'Common': 'text-green-400 border-green-500/30 bg-green-500/10',
  'Rare': 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  'Ultra Rare': 'text-purple-400 border-purple-500/30 bg-purple-500/10',
};

const IngredientsPanel: React.FC = () => {
  return (
    <div className="p-6 md:p-10">
      <div className="mb-6">
        <p className="text-white/40 text-xs uppercase tracking-[0.3em] mb-2">Raw Materials</p>
        <h2
          className="text-3xl md:text-4xl text-white"
          style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}
        >
          Fragrance Ingredients
        </h2>
        <p className="text-white/50 text-sm mt-2 max-w-lg">
          Komposisi bahan aroma terbaik dari varian best seller kami yang diramu secara eksklusif.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {ingredients.map((ing, i) => (
          <div
            key={i}
            className="glass-card rounded-xl overflow-hidden group cursor-pointer hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className="relative h-28 overflow-hidden">
              <img
                src={ing.image}
                alt={ing.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 saturate-[0.8] group-hover:saturate-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute top-2 right-2">
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-medium border ${rarityColors[ing.rarity]}`}>
                  {ing.rarity}
                </span>
              </div>
            </div>
            <div className="p-3">
              <div className="flex items-start justify-between gap-1 mb-1">
                <h3
                  className="text-white text-sm font-semibold leading-tight"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                >
                  {ing.name}
                </h3>
              </div>
              <p
                className="text-[10px] uppercase tracking-widest mb-2"
                style={{ color: ing.accentColor }}
              >
                {ing.origin}
              </p>
              <p className="text-white/40 text-[11px] leading-relaxed hidden sm:block">
                {ing.description}
              </p>
              <div className="mt-2">
                <span className="text-white/25 text-[10px] border border-white/10 rounded px-1.5 py-0.5">
                  {ing.family}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IngredientsPanel;
