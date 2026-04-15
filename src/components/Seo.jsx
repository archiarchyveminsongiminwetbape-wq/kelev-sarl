import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useI18n } from '../i18n/I18nProvider';
import { siteConfig } from '../config/site';

const Seo = ({ title, description, image, type = 'website', noIndex = false }) => {
  const { language, t } = useI18n();

  // Get localized title and description if keys are provided
  const localizedTitle = title.startsWith('seo.') ? t(title) : title;
  const localizedDescription = description.startsWith('seo.') ? t(description) : description;

  const fullTitle = localizedTitle
    ? `${localizedTitle} | ${siteConfig.name}`
    : siteConfig.name;

  const metaImage = image || siteConfig.seo.defaultImage;
  const canonicalUrl = `${siteConfig.url}${window.location.pathname}`;

  return (
    <Helmet>
      {/* Basic meta tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={localizedDescription} />
      <meta name="author" content={siteConfig.seo.author} />
      <meta name="keywords" content={siteConfig.seo.keywords.join(', ')} />
      
      {/* Language and canonical URL */}
      <html lang={language} />
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={localizedDescription} />
      <meta property="og:image" content={`${siteConfig.url}${metaImage}`} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:locale" content={language === 'fr' ? 'fr_FR' : 'en_US'} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={localizedDescription} />
      <meta name="twitter:image" content={`${siteConfig.url}${metaImage}`} />
      
      {/* Additional meta tags */}
      <meta name="robots" content={noIndex ? 'noindex,nofollow' : 'index,follow'} />
      <meta name="googlebot" content={noIndex ? 'noindex,nofollow' : 'index,follow'} />
      
      {/* Theme color */}
      <meta name="theme-color" content="#facc15" />
      
      {/* Viewport */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      
      {/* Manifest */}
      <link rel="manifest" href="/site.webmanifest" />
      
      {/* Preconnect to external domains */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      
      {/* Structured Data for Organization */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": siteConfig.name,
          "description": siteConfig.description,
          "url": siteConfig.url,
          "logo": `${siteConfig.url}/logo.png`,
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": siteConfig.contact.phone,
            "contactType": "customer service",
            "availableLanguage": ["French", "English"]
          },
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Rue de la Sécurité",
            "addressLocality": "Paris",
            "postalCode": "75001",
            "addressCountry": "FR"
          },
          "sameAs": [
            siteConfig.social.linkedin,
            siteConfig.social.facebook,
            siteConfig.social.twitter
          ].filter(Boolean)
        })}
      </script>
    </Helmet>
  );
};

export default Seo;
