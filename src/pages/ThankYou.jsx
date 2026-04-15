import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import Seo from '../components/Seo';

const ThankYou = () => {
  const { t } = useI18n();

  return (
    <>
      <Seo title="seo.thankYou" description="seo.thankYou" />
      
      <section className="hero-bg min-h-screen flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-primary-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-primary-100 mb-6">
            {t('thankYou.title')}
          </h1>
          
          <p className="text-xl text-primary-300 mb-12 max-w-2xl mx-auto">
            {t('thankYou.message')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn-primary text-lg px-8 py-4">
              {t('thankYou.backToHome')}
            </Link>
            <Link to="/services" className="btn-ghost text-lg px-8 py-4">
              {t('thankYou.viewServices')}
            </Link>
          </div>
          
          {/* Additional Information */}
          <div className="mt-16 p-6 bg-dark-800/50 rounded-lg border border-dark-700">
            <h2 className="text-xl font-semibold text-primary-100 mb-4">
              Prochaines étapes
            </h2>
            <div className="space-y-3 text-left max-w-md mx-auto">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary-500 text-sm font-bold">1</span>
                </div>
                <p className="text-primary-300 text-sm">
                  Un de nos experts examinera votre demande dans les plus brefs délais
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary-500 text-sm font-bold">2</span>
                </div>
                <p className="text-primary-300 text-sm">
                  Nous vous contacterons par téléphone ou email pour discuter de vos besoins
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-primary-500 text-sm font-bold">3</span>
                </div>
                <p className="text-primary-300 text-sm">
                  Nous vous proposerons une solution adaptée avec un devis personnalisé
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ThankYou;
