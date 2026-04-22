import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import { siteConfig } from '../config/site';

const Navbar = () => {
  const { language, toggleLanguage, t } = useI18n();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navItems = siteConfig.navigation.map(item => ({
    ...item,
    label: t(`nav.${item.name}`),
    href: item.href
  }));

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-gray-900/95 backdrop-blur-sm border-b border-gray-800' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 group"
            aria-label={siteConfig.name}
          >
            <img 
              src="/logo.png" 
              alt="KSS - Kelev Security Services"
              className="h-14 w-auto transition-transform duration-200 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.href
                    ? 'text-yellow-500'
                    : 'text-yellow-100 hover:text-yellow-300'
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg border border-gray-700 hover:border-yellow-500 transition-all duration-200 group"
              aria-label={t('nav.language')}
            >
              <span className="text-yellow-100 group-hover:text-yellow-300 transition-colors text-sm font-medium">
                {language === 'fr' ? 'FR' : 'EN'}
              </span>
            </button>

            {/* CTA Button */}
            <Link
              to="/contact"
              className="btn-primary text-sm"
            >
              {t('nav.quote')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Mobile Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg border border-gray-700 hover:border-yellow-500 transition-all duration-200"
              aria-label={t('nav.language')}
            >
              <span className="text-yellow-100 text-sm font-medium">
                {language === 'fr' ? 'FR' : 'EN'}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-yellow-100 hover:text-yellow-300 hover:bg-gray-800 transition-colors"
              aria-label={t('common.menu')}
              aria-expanded={isMenuOpen}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 ${
            isMenuOpen
              ? 'max-h-64 opacity-100 py-4'
              : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 py-2 rounded-lg text-base font-medium transition-colors duration-200 ${
                  location.pathname === item.href
                    ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    : 'text-yellow-100 hover:bg-gray-800 hover:text-yellow-300'
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            {/* Mobile CTA */}
            <Link
              to="/contact"
              className="btn-primary text-center mt-4"
            >
              {t('nav.quote')}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
