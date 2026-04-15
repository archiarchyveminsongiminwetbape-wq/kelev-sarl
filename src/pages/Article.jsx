import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import Seo from '../components/Seo';
import { articles } from '../content/articles';

const Article = () => {
  const { slug } = useParams();
  const { language, formatDate } = useI18n();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundArticle = articles.find(a => a.slug === slug);
    setArticle(foundArticle);
    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen hero-bg flex items-center justify-center">
        <div className="text-primary-300">{t('common.loading')}</div>
      </div>
    );
  }

  if (!article) {
    return (
      <>
        <Seo title="seo.notFound" description="seo.notFound" />
        <div className="min-h-screen hero-bg flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-primary-100 mb-4">
              {t('notFound.title')}
            </h1>
            <p className="text-primary-300 mb-8">
              {t('notFound.message')}
            </p>
            <Link to="/blog" className="btn-primary">
              {t('notFound.backToHome')}
            </Link>
          </div>
        </div>
      </>
    );
  }

  const title = language === 'fr' ? article.title : article.enTitle;
  const content = language === 'fr' ? article.content : article.enContent;
  const category = language === 'fr' ? article.category : article.enCategory;

  return (
    <>
      <Seo 
        title={title}
        description={language === 'fr' ? article.excerpt : article.enExcerpt}
        image={article.cover}
        type="article"
      />
      
      {/* Article Header */}
      <section className="hero-bg py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-primary-400 mb-6">
            <Link to="/" className="hover:text-primary-300 transition-colors">
              {t('nav.home')}
            </Link>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <Link to="/blog" className="hover:text-primary-300 transition-colors">
              {t('nav.blog')}
            </Link>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            <span className="text-primary-300">{title}</span>
          </nav>
          
          <div className="text-center">
            <div className="inline-block px-4 py-2 bg-primary-500/20 border border-primary-500/30 rounded-full text-primary-400 text-sm font-medium mb-4">
              {category}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-primary-100 mb-6">
              {title}
            </h1>
            
            <div className="flex items-center justify-center space-x-4 text-primary-400 text-sm">
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                <time dateTime={article.date}>{formatDate(article.date)}</time>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Cover Image */}
      <section className="bg-dark-800 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
            <img
              src={article.cover}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="prose prose-lg prose-invert max-w-none">
            <div 
              dangerouslySetInnerHTML={{ __html: content }}
              className="text-primary-300 leading-relaxed space-y-6"
            />
          </article>
          
          {/* Back to Blog */}
          <div className="mt-16 pt-8 border-t border-dark-800">
            <Link 
              to="/blog" 
              className="inline-flex items-center text-primary-500 hover:text-primary-400 font-medium transition-colors duration-200"
            >
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              {t('common.back')} {t('nav.blog')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Article;
