import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Specialties } from './components/Specialties';
import { About } from './components/About';
import { Team } from './components/Team';
import { Features } from './components/Features';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { DEFAULT_SITE_CONFIG } from './types';
import { MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Header scrolled={scrolled} logoUrl={DEFAULT_SITE_CONFIG.images.logoUrl} />

      <main>
        <Hero backgroundImage={DEFAULT_SITE_CONFIG.images.heroBackground} />
        <Specialties />
        <About aboutImage={DEFAULT_SITE_CONFIG.images.aboutImage} />
        <Features />
        <Team team={DEFAULT_SITE_CONFIG.team} />
        <Reviews />
        <Contact hours={DEFAULT_SITE_CONFIG.hours} />
      </main>

      <Footer logoUrl={DEFAULT_SITE_CONFIG.images.logoUrl} />

      {/* Floating WhatsApp Button */}
      <a
        href="https://api.whatsapp.com/send?phone=551139036333"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all transform hover:scale-110 flex items-center justify-center"
        aria-label="Agendar via WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
};

export default App;