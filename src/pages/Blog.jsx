import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import Seo from '../components/Seo';
import { articles } from '../content/articles';
import { videos } from '../content/videos';
import { photos } from '../content/photos';

const Blog = () => {
  const { t, language, formatDate } = useI18n();
  const [activeTab, setActiveTab] = useState('articles');

  const tabs = [
    { id: 'articles', label: t('blog.tabs.articles') },
    { id: 'videos', label: t('blog.tabs.videos') },
    { id: 'photos', label: t('blog.tabs.photos') }
  ];

  const renderArticles = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.map((article) => (
        <article key={article.slug} className="card group">
          <Link to={`/blog/article/${article.slug}`} className="block">
            <div className="aspect-w-16 aspect-h-9 mb-4 overflow-hidden rounded-lg">
              <img
                src={article.cover}
                alt={language === 'fr' ? article.title : article.enTitle}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm text-primary-400">
                <span>{language === 'fr' ? article.category : article.enCategory}</span>
                <time dateTime={article.date}>{formatDate(article.date)}</time>
              </div>
              
              <h3 className="text-xl font-semibold text-primary-100 group-hover:text-primary-200 transition-colors">
                {language === 'fr' ? article.title : article.enTitle}
              </h3>
              
              <p className="text-primary-300 line-clamp-3">
                {language === 'fr' ? article.excerpt : article.enExcerpt}
              </p>
              
              <div className="flex items-center text-primary-500 hover:text-primary-400 font-medium transition-colors">
                <span>{t('blog.readMore')}</span>
                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );

  const renderVideos = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {videos.map((video) => (
        <article key={video.id} className="card group">
          <div className="relative">
            <div className="aspect-w-16 aspect-h-9 mb-4 overflow-hidden rounded-lg">
              <img
                src={video.thumbnail}
                alt={language === 'fr' ? video.title : video.enTitle}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-12 h-12 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/75 text-white text-xs px-2 py-1 rounded">
                {video.duration}
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm text-primary-400">
              <span>{language === 'fr' ? video.category : video.enCategory}</span>
              <time dateTime={video.date}>{formatDate(video.date)}</time>
            </div>
            
            <h3 className="text-xl font-semibold text-primary-100 group-hover:text-primary-200 transition-colors">
              {language === 'fr' ? video.title : video.enTitle}
            </h3>
            
            <p className="text-primary-300 text-sm">
              {language === 'fr' ? video.description : video.enDescription}
            </p>
          </div>
        </article>
      ))}
    </div>
  );

  const renderPhotos = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {photos.map((photo) => (
        <article key={photo.id} className="card group overflow-hidden">
          <div className="aspect-w-1 aspect-h-1 overflow-hidden rounded-lg">
            <img
              src={photo.src}
              alt={language === 'fr' ? photo.alt : photo.enAlt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          
          <div className="p-4">
            <h3 className="text-lg font-semibold text-primary-100 group-hover:text-primary-200 transition-colors mb-2">
              {language === 'fr' ? photo.title : photo.enTitle}
            </h3>
            
            <div className="flex items-center justify-between text-sm text-primary-400">
              <span>{language === 'fr' ? photo.category : photo.enCategory}</span>
              <time dateTime={photo.date}>{formatDate(photo.date)}</time>
            </div>
          </div>
        </article>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'articles':
        return renderArticles();
      case 'videos':
        return renderVideos();
      case 'photos':
        return renderPhotos();
      default:
        return renderArticles();
    }
  };

  const hasContent = () => {
    switch (activeTab) {
      case 'articles':
        return articles.length > 0;
      case 'videos':
        return videos.length > 0;
      case 'photos':
        return photos.length > 0;
      default:
        return false;
    }
  };

  return (
    <>
      <Seo title="seo.blog" description="seo.blog" />
      
      {/* Hero Section */}
      <section className="hero-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-100 mb-6">
            {t('blog.hero.title')}
          </h1>
          <p className="text-xl text-primary-300 max-w-3xl mx-auto">
            {t('blog.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Tabs and Content */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-dark-800 rounded-lg p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-primary-500 text-dark-900'
                      : 'text-primary-300 hover:text-primary-200 hover:bg-dark-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="min-h-[400px]">
            {hasContent() ? (
              renderContent()
            ) : (
              <div className="text-center py-20">
                <svg className="w-16 h-16 text-primary-500/50 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <p className="text-primary-300 text-lg">
                  {t('blog.noContent')}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
