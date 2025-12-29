'use client';

import React, { useEffect, useRef, useState } from 'react';
import '../company.css';

const BusinessArea = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <section
            className={`business-area ${isVisible ? 'visible' : ''}`}
            ref={sectionRef}
        >
            <div className="container">
                <div className={`section-header business-header ${isVisible ? 'fade-in-active' : ''}`}>
                    <h2 className="section-title business-title">
                        명성 A&T는 통합 솔루션을 제공하는 전문 기업입니다.
                    </h2>
                    <p className="section-description business-description">
                        하드웨어와 소프트웨어를 넘어 완벽한 시공까지 책임지는 스마트 제조의 리더입니다.
                    </p>
                </div>

                <div className="venn-diagram">
                    {/* Top Circle - H/W */}
                    <div className="circle circle-top">
                        <div className="circle-label">H/W</div>
                        <div className="circle-content">
                            <ul>
                                <li>SO! Gnee 제품</li>
                                <li>스마트 센서</li>
                                <li>알람발생기</li>
                                <li>아이솔레이터</li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Left Circle - S/W */}
                    <div className="circle circle-left">
                        <div className="circle-label">S/W</div>
                        <div className="circle-content">
                            <ul>
                                <li>AI S/W : Gnee AI</li>
                                <li>HMI : SO! Gnee View</li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Right Circle - 시공 */}
                    <div className="circle circle-right">
                        <div className="circle-label">시공</div>
                        <div className="circle-content">
                            <ul>
                                <li>전기공사</li>
                                <li>자동제어</li>
                                <li>HMI시스템</li>
                            </ul>
                        </div>
                    </div>

                    {/* Center Logo */}
                    <div className="center-logo">
                        <img src="/favicon.ico" alt="명성A&T Logo" className="center-favicon" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BusinessArea;
