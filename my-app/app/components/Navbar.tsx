'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../contexts/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLanguages, setShowLanguages] = useState(false);
  const pathname = usePathname();
  const isProductsPage = pathname === '/products';
  const isCompanyPage = pathname === '/company';
  const isGrewCampaignPage = pathname === '/grewCampaign';
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    // ... handling scroll logic
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    // ... handling scroll logic
  };

  const getNavbarStyle = () => {
    if (isProductsPage || isCompanyPage) {
      // products, company 페이지일 때 - 계속 흰색 배경 유지
      return {
        background: 'rgba(255, 255, 255, 0.98)',
        boxShadow: 'none',
        backdropFilter: 'blur(10px)'
      };
    } else {
      // Home, grewCampaign 페이지일 때 - 계속 투명하게 유지
      return {
        background: 'transparent',
        boxShadow: 'none',
        backdropFilter: 'none'
      };
    }
  };

  return (
    <nav
      className="navbar"
      style={getNavbarStyle()}
    >
      <div className="nav-container">
        <div className="logo">
          <Link
            href="/"
            style={{
              color: (isProductsPage || isCompanyPage) ? 'var(--text-primary)' : '#ffffff',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            <img src="/favicon.ico" alt="Logo" className="logo-img" />
            (주)명성A&T
          </Link>
        </div>
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>

          <li>
            <Link
              href="/company"
              style={{ color: (isProductsPage || isCompanyPage) ? 'var(--text-primary)' : '#ffffff' }}
            >
              {t('nav.company')}
            </Link>
          </li>
          <li>
            <Link
              href="/products"
              style={{ color: (isProductsPage || isCompanyPage) ? 'var(--text-primary)' : '#ffffff' }}
            >
              {t('nav.products')}
            </Link>
          </li>
          <li>
            <Link
              href="/board"
              style={{ color: (isProductsPage || isCompanyPage) ? 'var(--text-primary)' : '#ffffff' }}
            >
              {t('nav.board')}
            </Link>
          </li>
          <li
            className="language-selector"
            onClick={() => setShowLanguages(!showLanguages)}
          >
            <div className="language-icon-wrapper">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: (isProductsPage || isCompanyPage) ? 'var(--text-primary)' : '#ffffff' }}
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              {showLanguages && (
                <div className="language-dropdown">
                  <button
                    className={`language-option ${language === 'ko' ? 'active' : ''}`}
                    onClick={() => setLanguage('ko')}
                  >
                    한국어
                  </button>
                  <button
                    className={`language-option ${language === 'en' ? 'active' : ''}`}
                    onClick={() => setLanguage('en')}
                  >
                    English
                  </button>
                </div>
              )}
            </div>
          </li>
        </ul>
        <div
          className="hamburger"
          onClick={() => setIsOpen(!isOpen)}
          style={{
            filter: (isProductsPage || isCompanyPage) ? 'none' : 'brightness(0) invert(1)'
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}
