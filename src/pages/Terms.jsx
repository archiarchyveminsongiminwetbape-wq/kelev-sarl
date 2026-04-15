import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import Seo from '../components/Seo';

const Terms = () => {
  const { t } = useI18n();

  return (
    <>
      <Seo title="seo.terms" description="seo.terms" />
      
      <section className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-yellow-100 mb-6">
              {t('terms.title')}
            </h1>
            <p className="text-xl text-yellow-300">
              {t('terms.subtitle')}
            </p>
          </div>

          <div className="space-y-8 text-yellow-300">
            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('terms.acceptance.title')}
              </h2>
              <p>{t('terms.acceptance.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('terms.services.title')}
              </h2>
              <p>{t('terms.services.content')}</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>{t('terms.services.items.security')}</li>
                <li>{t('terms.services.items.monitoring')}</li>
                <li>{t('terms.services.items.consulting')}</li>
                <li>{t('terms.services.items.events')}</li>
              </ul>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('terms.obligations.title')}
              </h2>
              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-semibold text-yellow-100 mb-2">
                    {t('terms.obligations.client.title')}
                  </h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>{t('terms.obligations.client.items.information')}</li>
                    <li>{t('terms.obligations.client.items.payment')}</li>
                    <li>{t('terms.obligations.client.items.cooperation')}</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-yellow-100 mb-2">
                    {t('terms.obligations.provider.title')}
                  </h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>{t('terms.obligations.provider.items.professionalism')}</li>
                    <li>{t('terms.obligations.provider.items.equipment')}</li>
                    <li>{t('terms.obligations.provider.items.confidentiality')}</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('terms.pricing.title')}
              </h2>
              <p>{t('terms.pricing.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('terms.payment.title')}
              </h2>
              <p>{t('terms.payment.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('terms.cancellation.title')}
              </h2>
              <p>{t('terms.cancellation.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('terms.liability.title')}
              </h2>
              <p>{t('terms.liability.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('terms.confidentiality.title')}
              </h2>
              <p>{t('terms.confidentiality.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('terms.modification.title')}
              </h2>
              <p>{t('terms.modification.content')}</p>
            </section>

            <section className="card">
              <h2 className="text-2xl font-semibold text-yellow-100 mb-4">
                {t('terms.contact.title')}
              </h2>
              <p>{t('terms.contact.content')}</p>
              <div className="mt-4">
                <Link 
                  to="/contact" 
                  className="btn-primary inline-block"
                >
                  {t('terms.contact.button')}
                </Link>
              </div>
            </section>
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/" 
              className="text-yellow-300 hover:text-yellow-200 transition-colors"
            >
              {t('terms.back')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Terms;
