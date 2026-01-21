import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe } from 'lucide-react';

const Header = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-xl font-bold tracking-tight cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          BIEL ZITO
        </div>

        <div className="flex items-center gap-8">
          <button
            onClick={() => scrollToSection('portfolio')}
            className="text-sm font-medium hover:opacity-60 transition-opacity"
          >
            {t.nav.portfolio}
          </button>
          <button
            onClick={() => scrollToSection('clients')}
            className="text-sm font-medium hover:opacity-60 transition-opacity"
          >
            {t.nav.clients}
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-sm font-medium hover:opacity-60 transition-opacity"
          >
            {t.nav.contact}
          </button>

          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border border-black hover:bg-black hover:text-white transition-all"
          >
            <Globe size={16} />
            {language.toUpperCase()}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;