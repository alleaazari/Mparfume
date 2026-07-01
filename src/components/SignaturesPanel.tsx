import React from 'react';
import perfume1 from '../assets/perfume_1.png';
import perfume2 from '../assets/perfume_2.png';
import perfume3 from '../assets/perfume_3.png';
import perfume4 from '../assets/perfume_4.png';

interface SignatureFragrance {
  name: string;
  year: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  description: string;
  intensity: number;
  image: string;
}

const fragrances: SignatureFragrance[] = [
  {
    name: 'Scandalous',
    year: '2024',
    topNotes: ['Raspberry', 'Litchi', 'Mandarin'],
    heartNotes: ['Black Peony', 'Jasmine', 'Praline'],
    baseNotes: ['Musk', 'Vanilla', 'Suede'],
    description: 'Sebuah perpaduan aroma buah Raspberry yang manis, Black Peony yang misterius, dan sentuhan Praline hangat yang menggoda.',
    intensity: 85,
    image: perfume1,
  },
  {
    name: 'Aqua Kiss',
    year: '2023',
    topNotes: ['Aloe Vera', 'Chamomile', 'Rain Notes'],
    heartNotes: ['Freesia', 'Daisy', 'Sea Notes'],
    baseNotes: ['White Sweet Blossom', 'Amber', 'Musk'],
    description: 'Keharuman air yang segar dan bunga Freesia yang sejuk, membawa suasana pantai yang menenangkan dan menyegarkan.',
    intensity: 65,
    image: perfume2,
  },
  {
    name: 'Taylor Swift',
    year: '2024',
    topNotes: ['Raspberry', 'Blackberry', 'Peach'],
    heartNotes: ['Honeysuckle', 'Hibiscus', 'Vanilla Orchid'],
    baseNotes: ['Sandalwood', 'Amber', 'Peach Musk'],
    description: 'Sentuhan aroma manis Peach dan Aprikot yang dipadukan dengan bunga Honeysuckle yang feminin, menciptakan kesan ceria dan anggun.',
    intensity: 75,
    image: perfume3,
  },
  {
    name: 'Ysl Black Opium',
    year: '2022',
    topNotes: ['Pear', 'Pink Pepper', 'Orange Blossom'],
    heartNotes: ['Coffee', 'Jasmine', 'Bitter Almond'],
    baseNotes: ['Vanilla', 'Patchouli', 'Cedarwood'],
    description: 'Aroma kopi yang kaya dan Vanilla yang manis, dipadukan dengan bunga putih untuk menciptakan wewangian yang sensual dan adiktif.',
    intensity: 90,
    image: perfume4,
  },
];

const IntensityBar: React.FC<{ value: number }> = ({ value }) => (
  <div className="flex items-center gap-2">
    <div className="flex-1 h-0.5 bg-white/10 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-1000"
        style={{
          width: `${value}%`,
          background: 'linear-gradient(90deg, #f97316, #ea580c)',
        }}
      />
    </div>
    <span className="text-white/30 text-xs">{value}%</span>
  </div>
);

const SignaturesPanel: React.FC = () => {
  return (
    <div className="p-4 sm:p-6 md:p-10">
      <div className="mb-8">
        <p className="text-white/40 text-xs uppercase tracking-[0.3em] mb-2">Iqbal Parfum</p>
        <h2
          className="text-3xl md:text-4xl text-white"
          style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}
        >
          Signature Scents
        </h2>
        <p className="text-white/50 text-sm mt-2 max-w-lg">
          Varian aroma eksklusif dan mewah yang dirancang khusus untuk memikat dan meninggalkan jejak keharuman abadi.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        {fragrances.map((frag, i) => (
          <div
            key={i}
            className="glass-card rounded-2xl overflow-hidden group cursor-pointer hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="relative h-32 sm:h-40 overflow-hidden">
              <img
                src={frag.image}
                alt={frag.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-4">
                <span className="text-white/40 text-xs tracking-widest">{frag.year}</span>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-2 py-0.5 rounded-full text-xs text-orange-300 border border-orange-500/30 bg-orange-500/10">
                  Signature
                </span>
              </div>
            </div>

            <div className="p-4">
              <h3
                className="text-white text-lg mb-1"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                {frag.name}
              </h3>
              <p className="text-white/50 text-xs leading-relaxed mb-4">
                {frag.description}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex gap-3 text-xs">
                  <div>
                    <p className="text-white/30 uppercase tracking-widest text-[10px] mb-1">Top</p>
                    <p className="text-white/70">{frag.topNotes.join(', ')}</p>
                  </div>
                </div>
                <div className="flex gap-3 text-xs">
                  <div>
                    <p className="text-white/30 uppercase tracking-widest text-[10px] mb-1">Heart</p>
                    <p className="text-white/70">{frag.heartNotes.join(', ')}</p>
                  </div>
                </div>
                <div className="flex gap-3 text-xs">
                  <div>
                    <p className="text-white/30 uppercase tracking-widest text-[10px] mb-1">Base</p>
                    <p className="text-white/70">{frag.baseNotes.join(', ')}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-white/30 text-[10px] uppercase tracking-widest mb-1">Aroma Intensity</p>
                <IntensityBar value={frag.intensity} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SignaturesPanel;
