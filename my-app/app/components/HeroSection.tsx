'use client';

import Link from 'next/link';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroSectionProps {
  setCurrentSection?: (index: number) => void;
}

export default function HeroSection({ setCurrentSection }: HeroSectionProps) {
  const { t } = useLanguage();

  const handleNavClick = (e: React.MouseEvent, id: string, index: number) => {
    e.preventDefault();

    // 1. 상태 업데이트 (풀페이지 스크롤 인덱스 동기화)
    if (setCurrentSection) {
      setCurrentSection(index);
    }

    // 2. 실제 스크롤 이동
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      {/* 배경 비디오 */}
      <div className="hero-video-container">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="hero-video"
        >
          <source src="https://storage.googleapis.com/myeongseong-homepage-resource/videos/MyeongseongIntroduce.mp4" type="video/mp4" />
          {/* 비디오를 지원하지 않는 브라우저를 위한 대체 텍스트 */}
          Your browser does not support the video tag.
        </video>
        {/* 비디오 위 오버레이 (어둡게 처리) */}
        <div className="hero-video-overlay"></div>
      </div>

      {/* 네비게이션 버튼 */}
      <div className="hero-nav-buttons fade-in delay-2">
        <a href="#AI" className="hero-nav-btn" onClick={(e) => handleNavClick(e, 'AI', 1)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon-svg">
            <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
            <rect x="9" y="9" width="6" height="6"></rect>
            <line x1="9" y1="1" x2="9" y2="4"></line>
            <line x1="15" y1="1" x2="15" y2="4"></line>
            <line x1="9" y1="20" x2="9" y2="23"></line>
            <line x1="15" y1="20" x2="15" y2="23"></line>
            <line x1="20" y1="9" x2="23" y2="9"></line>
            <line x1="20" y1="15" x2="23" y2="15"></line>
            <line x1="1" y1="9" x2="4" y2="9"></line>
            <line x1="1" y1="15" x2="4" y2="15"></line>
          </svg>
          AI
        </a>
        <a href="#predictive" className="hero-nav-btn" onClick={(e) => handleNavClick(e, 'predictive', 3)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon-svg">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
          예지보전
        </a>
        <a href="#sensor" className="hero-nav-btn" onClick={(e) => handleNavClick(e, 'sensor', 5)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon-svg">
            <circle cx="12" cy="12" r="2"></circle>
            <path d="M16.24 7.76a6 6 0 0 1 0 8.48"></path>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            <path d="M7.76 7.76a6 6 0 0 0 0 8.48"></path>
            <path d="M4.93 4.93a10 10 0 0 0 0 14.14"></path>
          </svg>
          스마트센서
        </a>
        <a href="#soginiview" className="hero-nav-btn" onClick={(e) => handleNavClick(e, 'soginiview', 7)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon-svg">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
          소지니뷰
        </a>
        <a href="#vision" className="hero-nav-btn" onClick={(e) => handleNavClick(e, 'vision', 9)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon-svg">
            <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
            <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
            <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
            <path d="M3 19v-2a2 2 0 0 1 2-2h2"></path>
            <line x1="7" y1="12" x2="17" y2="12"></line>
          </svg>
          비전
        </a>
        <a href="#plant" className="hero-nav-btn" onClick={(e) => handleNavClick(e, 'plant', 11)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon-svg">
            <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path>
            <path d="M17 18h1"></path>
            <path d="M12 18h1"></path>
            <path d="M7 18h1"></path>
          </svg>
          플랜트
        </a>
      </div>

      {/* 아래 방향 화살표 아이콘 */}
      <div className="hero-arrow">
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 10l5 5 5-5" />
        </svg>
      </div>

    </section>
  );
}
