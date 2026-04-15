import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import Seo from '../components/Seo';

const Privacy = () => {
  const { t } = useI18n();

  return (
    <>
      <Seo title="seo.privacy" description="seo.privacy" />
      
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-yellow-100 mb-6">
              {t('privacy.title')}
            </h1>
            <p className="text-xl text-yellow-300">
              {t('privacy.subtitle')}
            </p>
          </div>

          <div className="space-y-8 text-yellow-300">
            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('privacy.introduction.title')}
              </h2>
              <p>{t('privacy.introduction.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('privacy.data.title')}
              </h2>
              <p>{t('privacy.data.content')}</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>{t('privacy.data.items.name')}</li>
                <li>{t('privacy.data.items.email')}</li>
                <li>{t('privacy.data.items.phone')}</li>
                <li>{t('privacy.data.items.company')}</li>
                <li>{t('privacy.data.items.message')}</li>
              </ul>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('privacy.purpose.title')}
              </h2>
              <p>{t('privacy.purpose.content')}</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>{t('privacy.purpose.items.contact')}</li>
                <li>{t('privacy.purpose.items.quotes')}</li>
                <li>{t('privacy.purpose.items.services')}</li>
                <li>{t('privacy.purpose.items.newsletter')}</li>
              </ul>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('privacy.retention.title')}
              </h2>
              <p>{t('privacy.retention.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('privacy.rights.title')}
              </h2>
              <p>{t('privacy.rights.content')}</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>{t('privacy.rights.items.access')}</li>
                <li>{t('privacy.rights.items.rectify')}</li>
                <li>{t('privacy.rights.items.delete')}</li>
                <li>{t('privacy.rights.items.portability')}</li>
              </ul>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('privacy.security.title')}
              </h2>
              <p>{t('privacy.security.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('privacy.cookies.title')}
              </h2>
              <p>{t('privacy.cookies.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('privacy.contact.title')}
              </h2>
              <p>{t('privacy.contact.content')}</p>
              <div className="mt-4">
                <Link 
                  to="/contact" 
                  className="btn-primary inline-block"
                >
                  {t('privacy.contact.button')}
                </Link>
              </div>
            </section>
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/" 
              className="text-yellow-300 hover:text-yellow-200 transition-colors"
            >
              {t('privacy.back')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Privacy;
