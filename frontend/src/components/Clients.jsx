import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { clients } from '../mock';

const Clients = () => {
  const { t } = useLanguage();

  return (
    <section id="clients" className="py-32 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-bold tracking-tighter mb-4">
            {t.clients.title}
          </h2>
          <p className="text-xl text-gray-500">{t.clients.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {clients.map((client) => (
            <div
              key={client.id}
              className="flex items-center justify-center p-8 bg-white border border-gray-200 rounded-sm hover:shadow-lg transition-shadow duration-300"
            >
              <span className="text-lg font-medium text-gray-700">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;