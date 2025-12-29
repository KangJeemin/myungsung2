'use client';

import { useState, useRef, useEffect, Dispatch, SetStateAction } from 'react';
import { useRouter } from 'next/navigation';

interface FloatingActionsProps {
  setCurrentSection?: Dispatch<SetStateAction<number>>;
  showTopButton?: boolean;
  contactLink?: string;
}

export default function FloatingActions({
  setCurrentSection,
  showTopButton = true,
  contactLink
}: FloatingActionsProps) {
  const router = useRouter();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  },);

  const handleContactClick = () => {
    if (contactLink) {
      router.push(contactLink);
    } else {
      const contactSection = document.querySelector('#contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const scrollToTop = () => {
    // BannerSection 상태도 리셋
    if (setCurrentSection) {
      setCurrentSection(0);
    }

    // HeroSection으로 스크롤
    const heroSection = document.getElementById('hero');
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  return (
    <div className="floating-actions">
      {/* 문의하기 버튼 */}
      <button
        className="floating-action-btn floating-contact"
        onClick={handleContactClick}
        title="문의하기"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* 맨 위로 버튼 */}
      {showTopButton && (
        <button
          className="floating-action-btn floating-top"
          onClick={scrollToTop}
          title="맨 위로"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 15l-6-6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

