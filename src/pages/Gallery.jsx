import React from 'react';
import { useI18n } from '../i18n/I18nProvider';
import Seo from '../components/Seo';

const Gallery = () => {
  const { t } = useI18n();

  const images = [
    { id: 1, src: '/1.jpeg', alt: 'Security operation 1' },
    { id: 2, src: '/2.jpeg', alt: 'Security operation 2' },
    { id: 3, src: '/3.jpeg', alt: 'Security operation 3' },
    { id: 4, src: '/4.jpeg', alt: 'Security operation 4' },
    { id: 5, src: '/5.jpeg', alt: 'Security operation 5' },
    { id: 6, src: '/6.jpeg', alt: 'Security operation 6' },
    { id: 7, src: '/7.jpeg', alt: 'Security operation 7' },
    { id: 8, src: '/8.jpeg', alt: 'Security operation 8' },
    { id: 9, src: '/9.jpeg', alt: 'Security operation 9' },
    { id: 10, src: '/10.jpeg', alt: 'Security operation 10' },
    { id: 11, src: '/11.jpeg', alt: 'Security operation 11' },
    { id: 12, src: '/WhatsApp Image 2026-04-21 at 08.20.32.jpeg', alt: 'Security operation WhatsApp' }
  ];

  return (
    <>
      <Seo title="seo.gallery" description="seo.gallery" />
      
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-yellow-100 mb-6">
              {t('gallery.title')}
            </h1>
            <p className="text-xl text-yellow-300 max-w-3xl mx-auto">
              {t('gallery.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {images.map((image) => (
              <div 
                key={image.id} 
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white text-sm font-medium">
                    {t('gallery.image')} {image.id}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-yellow-300 mb-8">
              {t('gallery.cta.text')}
            </p>
            <a 
              href="/contact" 
              className="btn-primary inline-block"
            >
              {t('gallery.cta.button')}
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
