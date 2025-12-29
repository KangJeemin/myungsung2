'use client';

import React, { useState, useEffect } from 'react';
import '../css/ScrollDots.css';
import { banners } from '../data/bannerData';

export default function ScrollDots() {
    const [activeIndex, setActiveIndex] = useState(0);

    const allSectionIds = ['hero', ...banners.map(b => b.id)];

    const scrollToSection = (id: string, index: number) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveIndex(index);
        }
    };

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -20% 0px', // Trigger when section is more centered in viewport
            threshold: 0.3, // Lower threshold for earlier detection
        };

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const index = allSectionIds.indexOf(entry.target.id);
                    if (index !== -1) {
                        setActiveIndex(index);
                    }
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);
        allSectionIds.forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, [allSectionIds]);

    return (
        <div className="scroll-dots-container">
            {allSectionIds.map((id, index) => (
                <div
                    key={id}
                    className="scroll-dot-wrapper"
                    onClick={() => scrollToSection(id, index)}
                >
                    <div className={`scroll-dot ${activeIndex === index ? 'active' : ''}`} />
                </div>
            ))}
        </div>
    );
}
