'use client';

import HeroSection from './components/HeroSection';
import IntroSection from './components/IntroSection';
import Navbar from './components/Navbar';
import AboutSection from './components/AboutSection';
import CustomerSection from './components/CustomerSection';
import ServicesSection from './components/ServicesSection';
import AiFeatureSection from './components/AiFeatureSection';
import AiFeatureSection2 from './components/AiFeatureSection2';
import StatsSection from './components/StatsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import TeamSection from './components/TeamSection';
import PartnerSection from './components/PartnerSection';
import ESGSection from './components/ESGSection';
import NewsSection from './components/NewsSection';
import ECOPostSection from './components/ECOPostSection';
import LocationSection from './components/LocationSection';
import FloatingActions from './components/FloatingActions';
import CareersContent from './components/CareersContent';
import EvolutionSection from './components/EvolutionSection';
import BannerSection from './components/BannerSection';
import { banners } from './data/bannerData';
import ScrollDots from './components/ScrollDots';
import useFullPageScroll from './hooks/useFullPageScroll';

export default function Home() {
  // 풀페이지 스크롤 활성화
  const { setCurrentSection } = useFullPageScroll();

  return (
    <>
      <Navbar />
      <ScrollDots />
      <HeroSection setCurrentSection={setCurrentSection} />
      {/* <IntroSection /> */}
      {banners.map((banner) => (
        <BannerSection key={banner.id} {...banner} />
      ))}
      {/* <AiFeatureSection />
      <AiFeatureSection2 />
      <ServicesSection />
      <AboutSection />
      <CustomerSection />
      <StatsSection />
      <TeamSection />
      <PartnerSection />
      <ECOPostSection />
      <ESGSection />
      <NewsSection />
      <EvolutionSection />
      <CareersContent />
      <LocationSection />
      <ContactSection /> */}
      <Footer />
      <FloatingActions setCurrentSection={setCurrentSection} contactLink="/company#contact" />
    </>
  );
}
