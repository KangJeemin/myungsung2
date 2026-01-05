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
          AI
        </a>
        <a href="#predictive" className="hero-nav-btn" onClick={(e) => handleNavClick(e, 'predictive', 3)}>
          예지보전
        </a>
        <a href="#sensor" className="hero-nav-btn" onClick={(e) => handleNavClick(e, 'sensor', 5)}>
          스마트센서
        </a>
        <a href="#vision" className="hero-nav-btn" onClick={(e) => handleNavClick(e, 'vision', 9)}>
          비전
        </a>
        <a href="#plant" className="hero-nav-btn" onClick={(e) => handleNavClick(e, 'plant', 11)}>
          전기/자동제어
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
