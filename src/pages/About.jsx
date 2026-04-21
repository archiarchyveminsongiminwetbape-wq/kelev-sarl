import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import Seo from '../components/Seo';

const About = () => {
  const { t } = useI18n();

  return (
    <>
      <Seo title="seo.about" description="seo.about" />
      
      {/* Hero Section */}
      <section className="hero-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-yellow-100 mb-6">
            {t('about.hero.title')}
          </h1>
          <p className="text-xl text-yellow-300 max-w-3xl mx-auto">
            {t('about.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-yellow-100 mb-6">
                {t('about.story.title')}
              </h2>
              <p className="text-yellow-300 mb-6 leading-relaxed">
                {t('about.story.content1')}
              </p>
              <p className="text-yellow-300 mb-6 leading-relaxed">
                {t('about.story.content2')}
              </p>
              <p className="text-yellow-300 leading-relaxed">
                {t('about.story.content3')}
              </p>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <img 
                  src="/logo.png" 
                  alt="KSS - Kelev Security Services"
                  className="h-64 w-auto rounded-lg shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-transparent rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-yellow-100 mb-4">
              {t('about.values.title')}
            </h2>
            <p className="text-xl text-yellow-300 max-w-3xl mx-auto">
              {t('about.values.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t('about.values.items').map((value, index) => (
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

      {/* Team Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-yellow-100 mb-4">
              {t('about.team.title')}
            </h2>
            <p className="text-xl text-yellow-300 max-w-3xl mx-auto">
              {t('about.team.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t('about.team.members').map((member, index) => (
              <div key={index} className="card text-center">
                <div className="w-32 h-32 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-16 h-16 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-yellow-100 mb-2">
                  {member.name}
                </h3>
                <p className="text-yellow-500 mb-3">
                  {member.position}
                </p>
                <p className="text-yellow-300 text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-yellow-100 mb-4">
              {t('about.experience.title')}
            </h2>
            <p className="text-xl text-yellow-300 max-w-3xl mx-auto">
              {t('about.experience.subtitle')}
            </p>
          </div>
          
          <div className="card">
            <p className="text-yellow-300 leading-relaxed mb-6">
              {t('about.experience.intro')}
            </p>
            
            <p className="text-yellow-300 leading-relaxed mb-6">
              {t('about.experience.excellence')}
            </p>
            
            <h3 className="text-xl font-semibold text-yellow-100 mb-4">
              {t('about.experience.missions.title')}
            </h3>
            <ul className="list-disc list-inside space-y-3 mb-6 text-yellow-300">
              <li>{t('about.experience.missions.may20')}</li>
              <li>{t('about.experience.missions.diplomatic')}</li>
              <li>{t('about.experience.missions.events')}</li>
              <li>{t('about.experience.missions.can')}</li>
            </ul>
            
            <p className="text-yellow-300 leading-relaxed mb-6">
              {t('about.experience.deployment')}
            </p>
            
            <p className="text-yellow-300 leading-relaxed mb-6">
              {t('about.experience.synergy')}
            </p>
            
            <p className="text-yellow-300 leading-relaxed font-semibold">
              {t('about.experience.conclusion')}
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-100 mb-6">
            {t('about.cta.title')}
          </h2>
          <p className="text-xl text-yellow-300 mb-8 max-w-3xl mx-auto">
            {t('about.cta.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary text-lg px-8 py-4">
              {t('about.cta.contact')}
            </Link>
            <Link to="/services" className="btn-ghost text-lg px-8 py-4">
              {t('about.cta.services')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
