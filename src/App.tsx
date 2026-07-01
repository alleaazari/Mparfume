import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';

const App: React.FC = () => {
  return (
    <div
      className="min-h-screen bg-black text-white"
      style={{ letterSpacing: '-0.02em' }}
    >
      {/* SEO Meta handled in index.html */}
      <Navigation />
      <main>
        <HeroSection />
      </main>
    </div>
  );
};

export default App;
