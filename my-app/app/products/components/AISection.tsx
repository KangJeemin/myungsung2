import React, { useEffect } from 'react';

const AISection = () => {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 100;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <>
            <section id="ai-tech-section" className="sogini-custom-section light-mode" style={{ scrollMarginTop: '100px', backgroundColor: '#ffffff' }}>
                <div className="sogini-layout" style={{ flexDirection: 'column', minHeight: 'auto' }}>
                    {/* 상단 타이틀 영역 */}
                    <div className="sogini-right-panel" style={{ width: '100%', padding: '4rem 2rem 2.5rem 2rem', justifyContent: 'center', textAlign: 'center' }}>
                        <div className="sogini-content-container" style={{ margin: '0 auto', textAlign: 'center' }}>
                            <h2 className="sogini-title" style={{ marginBottom: '2rem' }}>AI Solutions</h2>
                            <div className="sensor-description" style={{ margin: '0 auto', maxWidth: '800px' }}>
                                <strong>다양한 산업 현장에 최적화된 맞춤형 AI 모델</strong>
                                <br />
                                명성에이앤티는 설비의 특성과 데이터의 성격에 따라
                                가장 적합한 알고리즘을 적용하여 최고의 예측 정확도를 보장합니다.
                            </div>
                        </div>
                    </div>

                    {/* 4AI Image Section */}
                    <div className="sogini-left-panel" style={{ width: '100%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 0 1rem 0' }}>
                        <div className="sogini-image-wrapper" style={{ maxWidth: '1200px', width: '100%', height: '480px', background: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', borderRadius: '24px', overflow: 'hidden' }}>
                            <img src="/AI_4_Equal_Pillars_Wide.png" alt="4 Pillars of AI: Time Series, Vision, RL, LLM" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    </div>
                </div>

                {/* 4 Feature Cards - Full Width White Background Wrapper */}
                <div style={{ width: '100%', background: '#ffffff', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
                    <div className="ai-category-buttons-horizontal">
                        <div
                            className="category-card-interactive"
                            onClick={() => scrollToSection('ai-equipment')}
                        >
                            <div className="category-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                                </svg>
                            </div>
                            <div className="category-card-content">
                                <h3>Time Series</h3>
                            </div>
                        </div>
                        <div
                            className="category-card-interactive"
                            onClick={() => scrollToSection('ai-inspection')}
                        >
                            <div className="category-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                    <circle cx="12" cy="12" r="3" />
                                </svg>
                            </div>
                            <div className="category-card-content">
                                <h3>Vision</h3>
                            </div>
                        </div>
                        <div
                            className="category-card-interactive"
                            onClick={() => scrollToSection('ai-operation')}
                        >
                            <div className="category-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    <path d="M12 8v4" />
                                    <path d="M12 16h.01" />
                                </svg>
                            </div>
                            <div className="category-card-content">
                                <h3>RL (Reinforcement Learning)</h3>
                            </div>
                        </div>
                        <div
                            className="category-card-interactive"
                            onClick={() => scrollToSection('ai-management')}
                        >
                            <div className="category-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                    <line x1="8" y1="7" x2="16" y2="7" />
                                    <line x1="8" y1="11" x2="16" y2="11" />
                                </svg>
                            </div>
                            <div className="category-card-content">
                                <h3>LLM</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Equipment Section */}
            <section id="ai-equipment" className="ai-detail-section equipment-ai-section" style={{ scrollMarginTop: '100px' }}>
                <div className="container">
                    {/* Header */}
                    <div className="ai-section-header">
                        <h2>Time Series</h2>
                    </div>

                    <div className="equipment-tech-grid">
                        <div className="equipment-image-col">
                            <div className="equipment-image-wrapper">
                                <img src="/timeseries_white_blue_v1.png" alt="Time Series Data Pipeline" className="equipment-tech-img" />
                            </div>
                        </div>
                        <div className="equipment-content-col" style={{ textAlign: 'center' }}>
                            <h3 className="equipment-sub-title">실시간 시계열 데이터 분석</h3>
                            <p className="equipment-desc">
                                설비에서 발생하는 대량의 진동, 전류, 온도 데이터를 초고속으로 수집하여 실시간으로 처리합니다.
                                명성의 <strong>Time Series AI</strong>는 변칙적인 데이터 속에서도 고장으로 이어지는
                                핵심적인 <strong>이상 패턴</strong>을 정확하게 감지하여 자산 수명을 연장시킵니다.
                            </p>
                            <ul className="equipment-feature-list">
                                <li><strong>Pre-processing:</strong> 노이즈 제거 및 고품질 데이터 정제</li>
                                <li><strong>Anomaly Detection:</strong> 고속 FFT 분석 기반 실시간 고장 징후 탐지</li>
                                <li><strong>Feature Engineering:</strong> 설비 최적화를 위한 핵심 데이터 추출</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision AI Section */}
            <section id="ai-inspection" className="ai-detail-section vision-ai-section" style={{ background: '#f8fafc', scrollMarginTop: '100px' }}>
                <div className="container">
                    {/* Header */}
                    <div className="ai-section-header">
                        <h2>Vision</h2>
                    </div>

                    <div className="vision-tech-grid">
                        <div className="vision-image-col">
                            <div className="vision-image-wrapper">
                                <img src="/vision_inspection_v3.png" alt="Vision Inspection System" className="vision-tech-img" />
                            </div>
                        </div>
                        <div className="vision-content-col" style={{ textAlign: 'center' }}>
                            <h3 className="vision-sub-title">지능형 영상 정밀 검사</h3>
                            <p className="vision-desc">
                                생산 라인에서 실시간으로 촬영되는 고화질 영상을 분석하여 육안으로 식별하기 어려운
                                미세한 <strong>표면 결함</strong>이나 <strong>비정형 오류</strong>를 완벽하게 탐지합니다.
                                단순 판정 이상의 통계 데이터를 제공하여 전체 공정 수율을 비약적으로 개선합니다.
                            </p>
                            <ul className="vision-feature-list">
                                <li><strong>Deep Vision Core:</strong> 비정형 데이터 판별을 위한 고도화된 모델</li>
                                <li><strong>Real-time Inference:</strong> 생산 속도에 맞춘 초고속 추론 시스템</li>
                                <li><strong>Edge Integration:</strong> 현장 장비와의 즉각적인 피드백 연동</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* RL AI Section */}
            <section id="ai-operation" className="ai-detail-section rl-ai-section" style={{ scrollMarginTop: '100px' }}>
                <div className="container">
                    {/* Header */}
                    <div className="ai-section-header">
                        <h2>Reinforcement Learning</h2>
                    </div>

                    <div className="rl-tech-grid">
                        <div className="rl-image-col">
                            <div className="rl-image-wrapper">
                                <img src="/rl_optimization_v4.png" alt="Reinforcement Learning Optimization" className="rl-tech-img" />
                            </div>
                        </div>
                        <div className="rl-content-col" style={{ textAlign: 'center' }}>
                            <h3 className="rl-sub-title">강화학습 기반 공정 최적화</h3>
                            <p className="rl-desc">
                                데이터 학습을 넘어, 스스로 최적의 제어 시나리오를 찾아 실행합니다.
                                설비의 가동 효율을 극대화하고 에너지 소비를 최소화하도록 <strong>에이전트(Agent)</strong>가
                                학습하며, 복잡한 다변수 환경에서도 안정적인 운전 가이드를 실시간으로 제시합니다.
                            </p>
                            <ul className="rl-feature-list">
                                <li><strong>Self-Optimization:</strong> 최적 운영 조건 자동 탐색 및 시뮬레이션</li>
                                <li><strong>Dynamic Control:</strong> 급격한 환경 변화에 대한 유연한 대응</li>
                                <li><strong>Efficiency Max:</strong> 생산성 및 에너지 가공 효율 극대화</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* LLM Section */}
            <section id="ai-management" className="ai-detail-section llm-ai-section" style={{ background: '#ffffff', scrollMarginTop: '100px' }}>
                <div className="container">
                    {/* Header */}
                    <div className="ai-section-header">
                        <h2>LLM</h2>
                    </div>

                    <div className="llm-tech-grid">
                        <div className="llm-image-col">
                            <div className="llm-image-wrapper">
                                <img src="/llm_industrial_v5.png" alt="LLM Industrial Knowledge Base" className="llm-tech-img" />
                            </div>
                        </div>
                        <div className="llm-content-col" style={{ textAlign: 'center' }}>
                            <h3 className="llm-sub-title">산업 특화 고지능 지식 엔진</h3>
                            <p className="llm-desc">
                                수십 년간 축적된 설비 매뉴얼, 운영 이력, 정비 노하우를 <strong>거대언어모델(LLM)</strong>이
                                학습하여 전수합니다. 작업자가 일상 언어로 질문하면 최적의 조치 방법을 즉각 답변하며,
                                기업 내부의 비정형 지식을 자산화하여 현장 대응력을 높입니다.
                            </p>
                            <ul className="llm-feature-list">
                                <li><strong>Natural Interaction:</strong> 일상적인 질의를 통한 즉각적 솔루션 획득</li>
                                <li><strong>Knowledge Base:</strong> 사내 설비 운영 지침의 디지털 자산화</li>
                                <li><strong>Diagnostic Guide:</strong> 고장 발생 시 정밀 진단 및 조치 가이드</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default AISection;
