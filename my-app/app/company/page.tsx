'use client';

import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BusinessArea from './components/BusinessArea';
import PartnerSection from '../components/PartnerSection';
import HistorySection from '../components/HistorySection';
import EvolutionSection from '../components/EvolutionSection';
import StatsSection from '../components/StatsSection';
import ECOPostSection from '../components/ECOPostSection';
import ESGSection from '../components/ESGSection';
import NewsSection from '../components/NewsSection';
import CareersContent from '../components/CareersContent';
import LocationSection from '../components/LocationSection';
import ContactSection from '../components/ContactSection';
import FloatingActions from '../components/FloatingActions';
import './company.css';

export default function CompanyPage() {
    const [showHistory, setShowHistory] = React.useState(false);

    return (
        <main className="company-page">
            <Navbar />
            <section className="company-hero">
                <div className="hero-background">
                    <img
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                        alt="Company Building"
                        className="hero-bg-image"
                    />
                    <div className="hero-overlay-dark"></div>
                </div>
                <div className="container">
                    <div className="hero-content-stacked">
                        <h1 className="page-title-white">회사 소개</h1>
                        <p className="hero-subtitle-white">끊임없는 혁신과 기술로 미래를 선도하는 명성에이엔티입니다.</p>
                    </div>
                </div>
            </section>

            <BusinessArea />
            <EvolutionSection onShowHistory={() => setShowHistory(true)} />
            <LocationSection />
            <StatsSection />
            <PartnerSection />
            <ECOPostSection />
            <ESGSection />
            <NewsSection />
            <CareersContent />

            {/* 연혁 모달 */}
            {showHistory && (
                <div className="history-modal-overlay" onClick={() => setShowHistory(false)}>
                    <div className="history-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close-btn" onClick={() => setShowHistory(false)}>×</button>
                        <HistorySection />
                    </div>
                </div>
            )}
            <ContactSection />
            <FloatingActions showTopButton={false} />
            <Footer />
        </main>
    );
}
