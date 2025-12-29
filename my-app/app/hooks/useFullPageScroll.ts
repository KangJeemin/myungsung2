'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import { banners } from '../data/bannerData';

export default function useFullPageScroll() {
    const [currentSection, setCurrentSection] = useState(0);
    const isScrollingRef = useRef(false);

    // useMemo로 메모이제이션하여 불필요한 재계산 방지
    const allSectionIds = useMemo(() => ['hero', ...banners.map(b => b.id)], []);
    const totalSections = allSectionIds.length;

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            // 이미 스크롤 중이면 무시
            if (isScrollingRef.current) {
                e.preventDefault();
                return;
            }

            // 스크롤 방향 감지
            const direction = e.deltaY > 0 ? 1 : -1;
            let nextSection = currentSection + direction;

            // 범위 체크
            if (nextSection < 0) nextSection = 0;
            if (nextSection >= totalSections) nextSection = totalSections - 1;

            // 같은 섹션이면 무시
            if (nextSection === currentSection) return;

            // 스크롤 잠금
            isScrollingRef.current = true;
            e.preventDefault();

            // 다음 섹션으로 이동
            const targetElement = document.getElementById(allSectionIds[nextSection]);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                setCurrentSection(nextSection);
            }

            // 1.5초 후 스크롤 잠금 해제
            setTimeout(() => {
                isScrollingRef.current = false;
            }, 1500);
        };

        // passive: false로 설정하여 preventDefault 가능하게
        window.addEventListener('wheel', handleWheel, { passive: false });

        return () => {
            window.removeEventListener('wheel', handleWheel);
        };
    }, [currentSection, allSectionIds, totalSections]);

    return { currentSection, setCurrentSection };
}
