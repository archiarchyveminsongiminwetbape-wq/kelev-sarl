import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import Seo from '../components/Seo';
import { siteConfig } from '../config/site';

const Home = () => {
  const { t } = useI18n();

  return (
    <>
      <Seo title="seo.home" description="seo.home" />
      
      {/* Hero Section */}
      <section className="hero-bg min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background Logo Pattern */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("/logo.png")`,
            backgroundSize: '200px 200px',
            backgroundPosition: 'center',
            backgroundRepeat: 'repeat',
            opacity: 0.05
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 via-transparent to-yellow-900/20"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Logo Hero */}
          <div className="mb-8">
            <img 
              src="/logo.png" 
              alt="KSS - Kelev Security Services"
              className="h-24 md:h-32 lg:h-40 w-auto mx-auto transition-transform duration-300 hover:scale-105"
            />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-yellow-100 mb-4">
            {t('home.hero.title')}
          </h1>
          <p className="text-xl md:text-2xl text-yellow-300 font-semibold mb-6 max-w-3xl mx-auto">
            {siteConfig.slogan}
          </p>
          <p className="text-xl md:text-2xl text-yellow-300 mb-8 max-w-3xl mx-auto">
            {t('home.hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary text-lg px-8 py-4">
              {t('home.hero.cta')}
            </Link>
            <Link to="/contact" className="btn-ghost text-lg px-8 py-4">
              {t('home.hero.contact')}
            </Link>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 to-transparent"></div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-yellow-100 mb-4">
              {t('home.values.title')}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t('home.values.items').map((value, index) => (
              <div key={index} className="card text-center">
                <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    {index === 0 && (
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    )}
                    {index === 1 && (
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    )}
                    {index === 2 && (
                      <path d="M13 7H7v6h6V7z" />
                    )}
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-yellow-100 mb-3">
                  {value.title}
                </h3>
                <p className="text-yellow-300 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Services Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-yellow-100 mb-4">
              {t('home.services.title')}
            </h2>
            <p className="text-xl text-yellow-300 max-w-3xl mx-auto">
              {t('home.services.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t('home.services.items').map((service, index) => (
              <div key={index} className="card group">
                <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mb-6 group-hover:bg-yellow-500/30 transition-colors duration-200">
                  <svg className="w-8 h-8 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    {index === 0 && (
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    )}
                    {index === 1 && (
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    )}
                    {index === 2 && (
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    )}
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-yellow-100 mb-3">
                  {service.title}
                </h3>
                <p className="text-yellow-300 leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary text-lg px-8 py-4">
              {t('home.services.cta')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
