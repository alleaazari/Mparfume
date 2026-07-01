import React, { useEffect, useRef, useState, useCallback } from 'react';
import RevealLayer from './RevealLayer';
import whisperBottles from '../assets/whisper_bottles.png';

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const targetX = useRef(0);
  const targetY = useRef(0);
  const currentX = useRef(0);
  const currentY = useRef(0);
  const rafId = useRef<number>(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Detect touch device
  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const animate = useCallback(() => {
    currentX.current = lerp(currentX.current, targetX.current, 0.1);
    currentY.current = lerp(currentY.current, targetY.current, 0.1);

    const dx = Math.abs(currentX.current - targetX.current);
    const dy = Math.abs(currentY.current - targetY.current);

    if (dx > 0.5 || dy > 0.5) {
      setMousePos({ x: currentX.current, y: currentY.current });
    }

    rafId.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    rafId.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId.current);
  }, [animate]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    targetX.current = e.clientX - rect.left;
    targetY.current = e.clientY - rect.top;
    setIsHovering(true);
  }, []);

  // Touch support for spotlight
  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const touch = e.touches[0];
    targetX.current = touch.clientX - rect.left;
    targetY.current = touch.clientY - rect.top;
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  const handleTouchEnd = useCallback(() => {
    setIsHovering(false);
  }, []);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-black"
      style={{ height: '100dvh' }}
    >
      {/* Layer 1 – Base image with zoom */}
      <div className="absolute inset-0 z-10">
        <img
          src={whisperBottles}
          alt="Iqbal Parfum hero background"
          className="w-full h-full object-cover hero-anim hero-zoom"
          draggable={false}
        />
        {/* Gradient overlays — stronger on mobile for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30" />
      </div>

      {/* Layer 2 – Reveal spotlight */}
      <RevealLayer
        mouseX={mousePos.x}
        mouseY={mousePos.y}
        active={isHovering}
      />

      {/* Layer 3 – Heading */}
      <div
        className="absolute z-50 w-full pointer-events-none"
        style={{ top: '16%' }}
      >
        <div className="px-6 sm:px-8 md:px-16">
          <h1
            className="block hero-anim hero-fade text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white leading-none"
            style={{
              fontFamily: 'var(--font-playfair)',
              fontStyle: 'italic',
              fontWeight: 400,
              animationDelay: '0.25s',
              textShadow: '0 2px 40px rgba(0,0,0,0.6)',
            }}
          >
            Essence of
          </h1>
          <span
            className="block hero-anim hero-fade text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white/90 font-light leading-none mt-1"
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 300,
              animationDelay: '0.42s',
              letterSpacing: '-0.04em',
              textShadow: '0 2px 40px rgba(0,0,0,0.6)',
            }}
          >
            pure elegance
          </span>
          {/* Decorative line */}
          <div
            className="mt-4 md:mt-6 h-px bg-gradient-to-r from-white/40 via-white/10 to-transparent w-32 sm:w-48 md:w-72 hero-anim hero-fade"
            style={{ animationDelay: '0.55s' }}
          />
          {/* Sub-tagline visible on mobile too */}
          <p
            className="mt-4 text-white/55 text-xs sm:text-sm leading-relaxed font-light tracking-wide max-w-[260px] sm:max-w-xs hero-anim hero-fade"
            style={{ animationDelay: '0.65s' }}
          >
            Jasmine · Sandalwood · Vanilla<br className="hidden sm:block" />
            <span className="sm:hidden"> · </span>
            Bottled for those who leave a trail.
          </p>
        </div>
      </div>

      {/* Layer 4 – Bottom-left paragraph (sm and up) */}
      <div
        className="absolute z-50 bottom-8 sm:bottom-12 left-6 sm:left-8 md:left-16 hidden sm:block max-w-xs hero-anim hero-fade"
        style={{ animationDelay: '0.7s' }}
      >
        <p className="text-white/55 text-xs sm:text-sm leading-relaxed font-light tracking-wide">
          A symphony of Grasse jasmine, aged sandalwood,<br />
          and rare Madagascan vanilla — bottled for those<br />
          who leave a trail worth remembering.
        </p>
      </div>

      {/* Layer 5 – Bottom CTA */}
      <div
        className="absolute z-50 hero-anim hero-fade"
        style={{
          bottom: '2rem',
          right: '1.5rem',
          animationDelay: '0.85s',
        }}
      >
        {/* Mobile: centered bottom, Desktop: right */}
        <div className="flex flex-col items-end gap-2 sm:gap-3">
          <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] hidden sm:block">
            Eau de Parfum · 100ml
          </p>
          <button
            className="group relative inline-flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
              boxShadow: '0 4px 24px rgba(249,115,22,0.4)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                '0 8px 32px rgba(249,115,22,0.6), 0 0 0 4px rgba(249,115,22,0.15)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                '0 4px 24px rgba(249,115,22,0.4)';
            }}
          >
            <span>Discover Scent</span>
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Spotlight / swipe hint */}
      {!isHovering && (
        <div
          className="absolute z-50 bottom-8 left-1/2 -translate-x-1/2 hero-anim hero-fade flex flex-col items-center gap-1.5"
          style={{ animationDelay: '1.2s' }}
        >
          <p className="text-white/25 text-[10px] tracking-[0.2em] uppercase whitespace-nowrap">
            {isTouchDevice ? 'Geser untuk reveal' : 'Move cursor to reveal'}
          </p>
          <div className="w-px h-6 bg-gradient-to-b from-white/25 to-transparent" />
        </div>
      )}
    </section>
  );
};

export default HeroSection;
