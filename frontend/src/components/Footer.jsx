import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { socialLinks } from '../mock';
import { Youtube, Instagram, Linkedin, Mail } from 'lucide-react';

const iconMap = {
  Youtube: Youtube,
  Instagram: Instagram,
  Linkedin: Linkedin,
  Mail: Mail
};

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
            {t.contact.title}
          </h2>
        </div>

        <div className="flex flex-col items-center gap-8">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-3">{t.contact.social}</p>
            <div className="flex gap-6">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon];
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center border border-black rounded-full hover:bg-black hover:text-white transition-all"
                    aria-label={link.platform}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Biel Zito. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;