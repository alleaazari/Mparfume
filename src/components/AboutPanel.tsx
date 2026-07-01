import React from 'react';
import whisperBottles from '../assets/whisper_bottles.png';

const AboutPanel: React.FC = () => {
  return (
    <div className="p-4 sm:p-6 md:p-10 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        
        {/* LEFT COLUMN: Text Content */}
        <div>
          {/* Header */}
          <div className="mb-8">
            <p className="text-white/40 text-xs uppercase tracking-[0.3em] mb-2">Our Story</p>
            <h2
              className="text-2xl sm:text-3xl md:text-5xl text-white leading-tight"
              style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}
            >
              A heritage written<br />in scent
            </h2>
          </div>

          {/* Narrative blocks */}
          <div className="space-y-6">
            {/* Origin */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-px bg-gradient-to-b from-white/30 to-transparent mt-1" />
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] mb-1">Founded 2009</p>
                <h3
                  className="text-white text-lg mb-2"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                >
                  Born in the ancient ateliers of Grasse
                </h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                  Iqbal Parfum began as a quiet obsession — a single perfumer's diary filled with
                  childhood memories of jasmine blossoms falling through open windows in Sumatra.
                  In 2009, that diary became a formula, and that formula became the brand the world
                  now calls Iqbal Parfum.
                </p>
              </div>
            </div>

            {/* Philosophy */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-px bg-gradient-to-b from-white/30 to-transparent mt-1" />
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] mb-1">Philosophy</p>
                <h3
                  className="text-white text-lg mb-2"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                >
                  Slow perfumery in a fast world
                </h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                  We reject shortcuts. Every formula is developed over a minimum of two years, tested
                  on natural skin in three climate zones, and signed only when the sillage — the
                  invisible trail left in the air — meets our exacting standard.
                </p>
              </div>
            </div>

            {/* Craftsmanship */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-px bg-gradient-to-b from-white/30 to-transparent mt-1" />
              <div>
                <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] mb-1">Craftsmanship</p>
                <h3
                  className="text-white text-lg mb-2"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                >
                  From earth to crystal
                </h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                  Each bottle is filled in our temperature-controlled atelier in Grasse under direct supervision.
                  The ingredients travel no more than 48 hours from harvest to laboratory — a rule we have never broken.
                </p>
              </div>
            </div>

            {/* Stats Numbers */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10">
              {[
                { value: '15+', label: 'Years of heritage' },
                { value: '42', label: 'Unique accords' },
                { value: '7', label: 'Global boutiques' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <p
                    className="text-white text-2xl md:text-3xl mb-0.5"
                    style={{ fontFamily: 'var(--font-playfair)', color: i === 0 ? '#22d3ee' : i === 1 ? '#818cf8' : '#f97316' }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-white/45 text-[9px] uppercase tracking-widest leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Quote */}
            <blockquote className="border-l-2 border-white/20 pl-4 py-1.5">
              <p
                className="text-white/70 text-base md:text-lg italic leading-relaxed"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                "A perfume is not a product. It is a moment suspended in air — a feeling
                that outlasts the wearer."
              </p>
              <cite className="text-white/30 text-[10px] mt-2 block not-italic uppercase tracking-widest">
                — Iqbal, Founder & Master Perfumer
              </cite>
            </blockquote>
          </div>
        </div>

        {/* RIGHT COLUMN: Image with Grayscale Hover Transition */}
        <div className="relative group w-full md:h-[550px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-zinc-900 self-center hidden md:block">
          <img
            src={whisperBottles}
            alt="Iqbal Parfum Atelier Shelf"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out grayscale group-hover:grayscale-0 brightness-75 group-hover:brightness-95 group-hover:scale-105"
            draggable={false}
          />
          {/* Subtle overlay accent */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 text-left pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <p className="text-white/95 text-xs font-semibold uppercase tracking-widest drop-shadow-md">
              Iqbal Parfum Atelier
            </p>
            <p className="text-white/50 text-[10px] drop-shadow-md mt-0.5">
              Lau Dendang, Deli Serdang
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPanel;
