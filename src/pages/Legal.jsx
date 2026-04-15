import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import Seo from '../components/Seo';
import { siteConfig } from '../config/site';

const Legal = () => {
  const { t } = useI18n();

  return (
    <>
      <Seo title="seo.legal" description="seo.legal" />
      
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-yellow-100 mb-6">
              {t('legal.title')}
            </h1>
            <p className="text-xl text-yellow-300">
              {t('legal.subtitle')}
            </p>
          </div>

          <div className="space-y-8 text-yellow-300">
            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('legal.company.title')}
              </h2>
              <div className="space-y-2">
                <p><strong>{t('legal.company.name')}:</strong> {siteConfig.name}</p>
                <p><strong>{t('legal.company.address')}:</strong> Douala, Yassa, Cameroun</p>
                <p><strong>{t('legal.company.email')}:</strong> contactkelev-security@protonmail.com</p>
                <p><strong>{t('legal.company.phone')}:</strong> +237 655 070 707</p>
              </div>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('legal.hosting.title')}
              </h2>
              <p>{t('legal.hosting.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('legal.intellectual.title')}
              </h2>
              <p>{t('legal.intellectual.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('legal.limitation.title')}
              </h2>
              <p>{t('legal.limitation.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('legal.law.title')}
              </h2>
              <p>{t('legal.law.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('legal.contact.title')}
              </h2>
              <p>{t('legal.contact.content')}</p>
              <div className="mt-4">
                <Link 
                  to="/contact" 
                  className="btn-primary inline-block"
                >
                  {t('legal.contact.button')}
                </Link>
              </div>
            </section>
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/" 
              className="text-yellow-300 hover:text-yellow-200 transition-colors"
            >
              {t('legal.back')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Legal;
