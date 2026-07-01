import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ShoppingBag, ChevronLeft } from 'lucide-react';
import SignaturesPanel from './SignaturesPanel';
import CollectionsPanel from './CollectionsPanel';
import IngredientsPanel from './IngredientsPanel';
import AboutPanel from './AboutPanel';
import BoutiquesPanel from './BoutiquesPanel';

type NavItem = 'Signatures' | 'Collections' | 'Ingredients' | 'About' | 'Boutiques' | null;

const NAV_ITEMS: NavItem[] = ['Signatures', 'Collections', 'Ingredients', 'About', 'Boutiques'];

const NavPanel: React.FC<{ item: NavItem }> = ({ item }) => {
  switch (item) {
    case 'Signatures': return <SignaturesPanel />;
    case 'Collections': return <CollectionsPanel />;
    case 'Ingredients': return <IngredientsPanel />;
    case 'About': return <AboutPanel />;
    case 'Boutiques': return <BoutiquesPanel />;
    default: return null;
  }
};

const Navigation: React.FC = () => {
  const [activePanel, setActivePanel] = useState<NavItem>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when mobile panel is open
  useEffect(() => {
    if (mobileOpen || activePanel) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen, activePanel]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close panel on outside click (desktop only)
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        panelRef.current && !panelRef.current.contains(e.target as Node) &&
        navRef.current && !navRef.current.contains(e.target as Node)
      ) {
        setActivePanel(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePanel(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  const togglePanel = (item: NavItem) => {
    setActivePanel(prev => (prev === item ? null : item));
  };

  const handleMobileNavItem = (item: NavItem) => {
    setActivePanel(item);
    setMobileOpen(false);
  };

  return (
    <>
      {/* ─── Fixed Nav Bar ──────────────────────────────── */}
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
        style={{
          background: scrolled || activePanel || mobileOpen
            ? 'rgba(0,0,0,0.92)'
            : 'transparent',
          backdropFilter: scrolled || activePanel || mobileOpen ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled || activePanel || mobileOpen ? 'blur(20px)' : 'none',
          borderBottom: scrolled || activePanel ? '1px solid rgba(255,255,255,0.07)' : 'none',
        }}
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-10 h-14 sm:h-16 flex items-center justify-between">

          {/* Logo + Wordmark */}
          <a href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="15.5" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
              <ellipse cx="16" cy="16" rx="6" ry="10" stroke="white" strokeWidth="1.5" fill="none"/>
              <ellipse cx="16" cy="16" rx="10" ry="6" stroke="white" strokeWidth="1" fill="none" opacity="0.5"/>
              <circle cx="16" cy="16" r="2" fill="white"/>
              <circle cx="16" cy="7" r="1.5" fill="#f97316"/>
            </svg>
            <div>
              <p
                className="text-white text-sm font-semibold leading-none tracking-wide"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Iqbal Parfum
              </p>
              <p className="text-white/30 text-[8px] sm:text-[9px] uppercase tracking-[0.2em] leading-none mt-0.5">
                Maison de Parfum
              </p>
            </div>
          </a>

          {/* Center pill nav — desktop only */}
          <div className="hidden md:flex items-center glass-pill rounded-full px-2 py-1.5 gap-1">
            {NAV_ITEMS.map(item => (
              <button
                key={item}
                onClick={() => togglePanel(item)}
                className="relative px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200"
                style={{
                  color: activePanel === item ? '#fff' : 'rgba(255,255,255,0.6)',
                  background: activePanel === item ? 'rgba(255,255,255,0.12)' : 'transparent',
                }}
                onMouseEnter={e => {
                  if (activePanel !== item)
                    (e.currentTarget as HTMLButtonElement).style.color = '#fff';
                }}
                onMouseLeave={e => {
                  if (activePanel !== item)
                    (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.6)';
                }}
              >
                {item}
                {item === 'Boutiques' && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-orange-500 ring-2 ring-black" />
                )}
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="https://wa.me/6281260870529?text=Halo%20Iqbal%20Parfum%2C%20saya%20ingin%20tanya-tanya%20mengenai%20koleksi%20parfum."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium text-black transition-all duration-200 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #f5f5f5 0%, #e5e5e5 100%)' }}
            >
              <ShoppingBag size={14} />
              Shop Now
            </a>

            {/* Mobile: Shop icon */}
            <a
              href="https://wa.me/6281260870529?text=Halo%20Iqbal%20Parfum%2C%20saya%20ingin%20tanya-tanya%20mengenai%20koleksi%20parfum."
              target="_blank"
              rel="noopener noreferrer"
              className="md:hidden p-2 rounded-full text-white/70 hover:text-white transition-colors flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.06)' }}
            >
              <ShoppingBag size={16} />
            </a>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-full transition-colors duration-200"
              style={{ background: 'rgba(255,255,255,0.08)' }}
              onClick={() => {
                setMobileOpen(prev => !prev);
                setActivePanel(null);
              }}
              aria-label="Toggle menu"
            >
              {mobileOpen
                ? <X size={18} className="text-white" />
                : <Menu size={18} className="text-white" />
              }
            </button>
          </div>
        </div>
      </nav>

      {/* ─── Mobile Menu Overlay ─────────────────────────── */}
      <div
        className="fixed inset-0 z-[90] md:hidden"
        style={{
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'auto' : 'none',
          background: 'rgba(0,0,0,0.97)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          transition: 'opacity 0.25s ease',
        }}
      >
        <div className="flex flex-col h-full pt-20 pb-10 px-6">
          {/* Menu items */}
          <div className="flex flex-col gap-1 flex-1">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item}
                onClick={() => handleMobileNavItem(item)}
                className="w-full text-left px-4 py-4 rounded-2xl flex items-center justify-between group transition-all duration-200 active:scale-[0.98]"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  animationDelay: `${i * 0.06}s`,
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="text-white/30 text-xs tabular-nums"
                    style={{ minWidth: '1.5rem' }}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className="text-white text-xl group-hover:text-white/80 transition-colors"
                    style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}
                  >
                    {item}
                  </span>
                  {item === 'Boutiques' && (
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-orange-500 text-white">
                      New
                    </span>
                  )}
                </div>
                <ChevronLeft size={16} className="text-white/30 rotate-180 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>

          {/* Bottom actions */}
          <div className="space-y-3 pt-6 border-t border-white/10">
            <a
              href="https://wa.me/6281260870529?text=Halo%20Iqbal%20Parfum%2C%20saya%20ingin%20tanya-tanya%20mengenai%20koleksi%20parfum."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-2xl text-sm font-semibold text-black flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, #f5f5f5 0%, #e5e5e5 100%)' }}
            >
              <ShoppingBag size={16} />
              Shop Now
            </a>
            <p className="text-white/20 text-xs text-center tracking-widest uppercase">
              Iqbal Parfum · Maison de Parfum
            </p>
          </div>
        </div>
      </div>

      {/* ─── Desktop Dropdown Panel ──────────────────────── */}
      {activePanel && (
        <div
          ref={panelRef}
          className="fixed left-0 right-0 z-[99] nav-dropdown hidden md:block"
          style={{
            top: '64px',
            background: 'rgba(8,8,8,0.97)',
            backdropFilter: 'blur(32px)',
            WebkitBackdropFilter: 'blur(32px)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            maxHeight: 'calc(100dvh - 64px)',
            overflowY: 'auto',
          }}
        >
          <div className="max-w-screen-xl mx-auto">
            <NavPanel item={activePanel} />
          </div>
        </div>
      )}

      {/* ─── Mobile Panel (full screen) ──────────────────── */}
      {activePanel && (
        <div
          className="fixed inset-0 z-[95] md:hidden flex flex-col"
          style={{
            background: 'rgba(5,5,5,0.99)',
            backdropFilter: 'blur(32px)',
            WebkitBackdropFilter: 'blur(32px)',
          }}
        >
          {/* Sticky header with back button */}
          <div
            className="flex-shrink-0 flex items-center gap-3 px-4 h-14 border-b"
            style={{
              background: 'rgba(0,0,0,0.8)',
              borderColor: 'rgba(255,255,255,0.08)',
            }}
          >
            <button
              onClick={() => {
                setActivePanel(null);
                setMobileOpen(false);
              }}
              className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors py-2 pr-2"
            >
              <ChevronLeft size={18} />
              <span className="text-sm">Back</span>
            </button>
            <div className="w-px h-5 bg-white/15" />
            <span
              className="text-white text-sm"
              style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}
            >
              {activePanel}
            </span>
          </div>

          {/* Scrollable panel content */}
          <div className="flex-1 overflow-y-auto">
            <NavPanel item={activePanel} />
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
