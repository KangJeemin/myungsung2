'use client';

import Link from 'next/link';
import Image from 'next/image';
import '../css/BannerSection.css';
import { useLanguage } from '../contexts/LanguageContext';
import { BannerContent } from '../data/bannerData';

export default function BannerSection({ imageSrc, ko, en, id }: BannerContent) {
    const { language } = useLanguage();

    const currentContent = language === 'ko' ? ko : en;

    return (
        <section id={id} className="banner-section">
            <div className="banner-bg">
                <Image
                    src={imageSrc}
                    alt={currentContent.title}
                    fill
                    priority
                    className="banner-img"
                />
                <div className="banner-overlay"></div>
            </div>

            <div className="banner-content">
                <h2 className="banner-title">{currentContent.title}</h2>
                <p className="banner-description">{currentContent.description}</p>
                <Link href={currentContent.link} className="banner-btn">
                    {currentContent.btn}
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M5 12h14" />
                        <path d="M12 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </section>
    );
}
