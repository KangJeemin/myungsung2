'use client';

import React from 'react';
import '../css/IntroSection.css';

const IntroSection = () => {
    return (
        <section className="intro-section">
            <div className="intro-container">
                <h2 className="intro-title">
                    아직도 눈으로 보고<br />직접 기록하시나요?
                </h2>
                <p className="intro-description">
                    매일 반복되는 수기 관리, 예상치 못한 돌발 이상, 어디서부터 잘 못 됐는지 알 수 없는 품질 불량 ···<br />
                    이제 눈으로 보는 관리에서 데이터 기반 관리로, 경험 의존 판단에서 AI 분석 기반 판단으로 전환해 보세요.
                </p>
            </div>
        </section>
    );
};

export default IntroSection;
