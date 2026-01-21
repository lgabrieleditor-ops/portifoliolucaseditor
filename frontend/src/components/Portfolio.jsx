import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioVideos } from '../mock';

const Portfolio = () => {
  const { language, t } = useLanguage();

  return (
    <section id="portfolio" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-bold tracking-tighter mb-4">
            {t.portfolio.title}
          </h2>
          <p className="text-xl text-gray-500">{t.portfolio.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {portfolioVideos.map((video) => (
            <div key={video.id} className="group">
              <div className="relative aspect-video bg-gray-100 mb-6 overflow-hidden rounded-sm">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={language === 'en' ? video.title : video.titlePt}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="text-2xl font-semibold mb-2">
                {language === 'en' ? video.title : video.titlePt}
              </h3>
              <p className="text-gray-600">
                {language === 'en' ? video.description : video.descriptionPt}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;