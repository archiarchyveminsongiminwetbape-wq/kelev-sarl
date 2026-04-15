import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import Seo from '../components/Seo';

const NotFound = () => {
  const { t } = useI18n();

  return (
    <>
      <Seo title="seo.notFound" description="seo.notFound" noIndex />
      
      <section className="hero-bg min-h-screen flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* 404 Number */}
          <div className="text-8xl md:text-9xl font-bold text-primary-500/20 mb-8">
            404
          </div>
          
          {/* Error Icon */}
          <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-primary-100 mb-6">
            {t('notFound.title')}
          </h1>
          
          <p className="text-xl text-primary-300 mb-12 max-w-2xl mx-auto">
            {t('notFound.message')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn-primary text-lg px-8 py-4">
              {t('notFound.backToHome')}
            </Link>
            <Link to="/contact" className="btn-ghost text-lg px-8 py-4">
              {t('notFound.contact')}
            </Link>
          </div>
          
          {/* Search Suggestion */}
          <div className="mt-16 p-6 bg-dark-800/50 rounded-lg border border-dark-700">
            <h2 className="text-xl font-semibold text-primary-100 mb-4">
              Vous cherchez peut-être :
            </h2>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/services" className="px-4 py-2 bg-dark-700 hover:bg-dark-600 text-primary-300 rounded-lg transition-colors">
                Nos Services
              </Link>
              <Link to="/blog" className="px-4 py-2 bg-dark-700 hover:bg-dark-600 text-primary-300 rounded-lg transition-colors">
                Blog
              </Link>
              <Link to="/contact" className="px-4 py-2 bg-dark-700 hover:bg-dark-600 text-primary-300 rounded-lg transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
