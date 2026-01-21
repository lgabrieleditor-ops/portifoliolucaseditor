import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 relative">
      <div className="max-w-4xl text-center">
        <h1 className="text-8xl md:text-9xl font-bold tracking-tighter mb-6 animate-fade-in">
          {t.hero.title}
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 mb-12 animate-fade-in-delay">
          {t.hero.subtitle}
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {t.hero.qualities.map((quality, index) => (
            <div
              key={index}
              className="px-6 py-3 border border-black rounded-full text-sm font-medium animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {quality}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2 text-sm text-gray-400">
          <span>{t.hero.scrollText}</span>
          <ChevronDown size={20} />
        </div>
      </div>
    </section>
  );
};

export default Hero;