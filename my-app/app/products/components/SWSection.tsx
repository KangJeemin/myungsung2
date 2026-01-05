import React from 'react';

const SWSection = () => {
    return (
        <>
            {/* 소지니 뷰 (HMI) 섹션 */}
            <section id="sogini-view" className="sogini-custom-section light-mode" style={{ scrollMarginTop: '100px', backgroundColor: '#ffffff' }}>
                <div className="sogini-layout" style={{ flexDirection: 'column', minHeight: 'auto' }}>
                    {/* 상단 타이틀 영역 */}
                    <div className="sogini-right-panel" style={{ width: '100%', padding: '6rem 2rem 2rem 2rem', justifyContent: 'center', textAlign: 'center' }}>
                        <div className="sogini-content-container" style={{ margin: '0 auto', textAlign: 'center' }}>
                            <h2 className="sogini-title" style={{ marginBottom: '2rem' }}>Sogini View</h2>
                            <div className="sensor-description" style={{ margin: '0 auto', maxWidth: '800px' }}>
                                <strong>지능형 공장 통합 모니터링 (HMI)</strong>
                                <br />
                                현장의 모든 물리적 센서 데이터를 디지털로 시각화하는 강력한 접점입니다.<br />
                                직관적인 UI를 통해 실시간 설비 상태를 한눈에 파악하고,<br />
                                데이터 분석에 기반한 신속한 의사결정을 실현합니다.
                            </div>
                        </div>
                    </div>

                    {/* 메인 이미지 영역 */}
                    <div className="sogini-left-panel" style={{ width: '100%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 0 4rem 0' }}>
                        <div className="sogini-image-wrapper" style={{ maxWidth: '1200px', width: '95%', height: 'auto', background: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', borderRadius: '24px', overflow: 'hidden' }}>
                            <img
                                src="/soginiviewMain.png"
                                alt="Sogini View HMI Dashboard"
                                style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                            />
                        </div>
                    </div>
                </div>

                {/* HMI 상세 기술 섹션 (Tech Deep Dive) */}
                <div className="ai-detail-section" style={{ background: '#ffffff', paddingTop: '4rem', paddingBottom: '6rem' }}>
                    <div className="container">
                        <div className="ai-section-header" style={{ marginBottom: '4rem' }}>
                            <h2 style={{ color: '#0f172a' }}>진보된 HMI 인터페이스</h2>
                            <p style={{ color: '#64748b' }}>Precision Visualization & Integrated Edge Control</p>
                        </div>

                        <div className="vision-tech-grid" style={{ gap: '4rem' }}>
                            <div className="vision-content-col">
                                <h3 className="vision-sub-title">실시간 종합 모니터링</h3>
                                <p className="vision-desc">
                                    스마트 센서와 통신 모듈로부터 전달된 진동, 온도, 전압 데이터를 <br />
                                    <strong>실시간 파형(Waveform)</strong> 및 <strong>스펙트럼 분석</strong>을 통해 시각화합니다.
                                    복잡한 산업 데이터를 직관적인 그래프와 지표로 변환하여 현장 작업자의 직관력을 극대화합니다.
                                </p>
                                <ul className="vision-feature-list">
                                    <li><strong>Multi-Sensor Fusion:</strong> 이기종 센서 데이터 통합 표시</li>
                                    <li><strong>Intuitive Dashboard:</strong> 사용자 중심의 UX/UI 설계</li>
                                </ul>
                            </div>
                            <div className="vision-image-col">
                                <div className="vision-image-wrapper">
                                    <img src="/sogini_view_detail.png" alt="Sogini View Detail UI" className="vision-tech-img" style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* HMI-AI Convergence Bridge Section (Clean White Version) */}
            <section className="sogini-custom-section light-mode" style={{
                backgroundColor: '#ffffff',
                padding: '8rem 0',
                borderTop: '1px solid #f1f5f9'
            }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                            연결을 넘어선 <span style={{ color: '#3b82f6' }}>지능의 완성</span>
                        </h2>
                        <p style={{ fontSize: '1.25rem', color: '#64748b', lineHeight: '1.7', marginBottom: '4rem' }}>
                            소지니 뷰(HMI)를 통해 확보된 실시간 데이터는<br />
                            이제 명성의 독자적인 AI 엔진과 만나 <strong>'지능형 예지보전'</strong>으로 진화합니다.
                        </p>

                        {/* Connection Visualization */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3rem', marginBottom: '4rem' }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ width: '80px', height: '80px', borderRadius: '20px', backgroundColor: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', border: '1px solid #e2e8f0' }}>
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                                        <line x1="8" y1="21" x2="16" y2="21" />
                                        <line x1="12" y1="17" x2="12" y2="21" />
                                    </svg>
                                </div>
                                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#475569' }}>Sogini View</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <div style={{ width: '60px', height: '1px', background: 'linear-gradient(to right, #e2e8f0, #3b82f6, #e2e8f0)' }}></div>
                                <div style={{ padding: '0 1rem' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="12" y1="5" x2="12" y2="19" />
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                    </svg>
                                </div>
                                <div style={{ width: '60px', height: '1px', background: 'linear-gradient(to right, #e2e8f0, #3b82f6, #e2e8f0)' }}></div>
                            </div>

                            <div style={{ textAlign: 'center' }}>
                                <div style={{ width: '80px', height: '80px', borderRadius: '20px', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', border: '1px solid #bfdbfe' }}>
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
                                        <path d="M12 12L2.05 12.05" />
                                        <path d="M12 12V2.05" />
                                        <path d="M12 12l7.07-7.07" />
                                        <path d="m12 12 7.07 7.07" />
                                    </svg>
                                </div>
                                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#1e40af' }}>Sogini AI Engine</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 기존 AI예지보전 섹션 */}
            <section id="predictive-ai" className="sogini-custom-section light-mode" style={{ scrollMarginTop: '100px', borderTop: '1px solid #f1f5f9' }}>
                <div className="sogini-layout" style={{ flexDirection: 'column', minHeight: 'auto' }}>
                    {/* 상단 콘텐츠 영역 */}
                    <div className="sogini-right-panel" style={{ width: '100%', padding: '6rem 2rem 2rem 2rem', justifyContent: 'center', textAlign: 'center' }}>
                        <div className="sogini-content-container" style={{ margin: '0 auto', textAlign: 'center' }}>
                            <h2 className="sogini-title" style={{ marginBottom: '2rem' }}>AI예지보전</h2>
                            <div className="sensor-description" style={{ margin: '0 auto', maxWidth: '800px' }}>
                                <strong>데이터가 스스로 말하게 하는 기술</strong>
                                <br />
                                현장의 설비 데이터를 AI가 스스로 학습하고 분석하여,<br />
                                전문가조차 놓칠 수 있는 미세한 고장 징후까지<br />
                                사전에 정확하게 예측하는 지능형 솔루션입니다.
                            </div>
                        </div>
                    </div>

                    {/* 하단 이미지 영역 */}
                    <div className="sogini-left-panel" style={{ width: '100%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 0 4rem 0' }}>
                        <div className="sogini-image-wrapper" style={{ maxWidth: '1200px', width: '95%', height: 'auto', background: 'transparent', boxShadow: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <img
                                src="https://storage.googleapis.com/myeongseong-homepage-resource/images/AIPredicted.png"
                                alt="AI-predicted"
                                style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                            />
                        </div>
                    </div>
                </div>

                <div className="sogini-features-bottom">
                    <div className="container">
                        <div className="sogini-features-list three-cols">
                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">01</span>
                                <div className="sogini-feature-text">
                                    <h3>현장 데이터 이해</h3>
                                    <p>공장 현장에서 바로 데이터를 이해하고 학습</p>
                                </div>
                            </div>

                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">02</span>
                                <div className="sogini-feature-text">
                                    <h3>CPU 환경 동작</h3>
                                    <p>일반 CPU 환경에서도 동작 가능한 자체 AI 모델</p>
                                    <p className="sogini-sub-text">• CPU에서 센서 동시 10개 -M4기준</p>
                                    <p className="sogini-sub-text">• GPU에서 센서 동시 200개 -M4기준</p>
                                </div>
                            </div>

                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">03</span>
                                <div className="sogini-feature-text">
                                    <h3>단차 기반 진단</h3>
                                    <p>단차기반으로 고장 설비를 판단</p>
                                </div>
                            </div>

                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">04</span>
                                <div className="sogini-feature-text">
                                    <h3>빅데이터 AI 분석</h3>
                                    <p>고장이력이 발생할 경우 빅데이터에 누적하여 AI로 고장 설비를 찾아냄</p>
                                </div>
                            </div>

                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">05</span>
                                <div className="sogini-feature-text">
                                    <h3>오토레이블링</h3>
                                    <p>유사한 패턴을 자동으로 찾아 라벨링을 수행</p>
                                </div>
                            </div>

                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">06</span>
                                <div className="sogini-feature-text">
                                    <h3>미세진동 감지</h3>
                                    <p>미세진동 감지 1mg</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* 핵심 메시지 및 결론 섹션 */}
                <div className="sogini-message-section">
                    <div className="container">
                        <div className="sogini-quote-box">
                            <blockquote>
                                "기존 AI는 GPU가 있어야 굴러갔지만, AI예지보전은 'AI를 위한 공장'이 아니라, <span className="highlight">'공장을 위한 AI'</span>를 만들었습니다."
                            </blockquote>
                        </div>

                        <p className="sogini-footer-text">
                            이 말은 곧, 복잡한 인프라 없이도 설비의 이상 징후를 실시간으로 분석하고, 스스로 학습하며 점점 정교해지는 AI 시스템을 구현했다는 뜻입니다.
                        </p>

                        <div className="sogini-conclusion">
                            <p>
                                "이제는 AI예지보전을 통해 고가의 인프라, 복잡한 구축, 전문 인력 의존이라는 기존의 장벽을 넘어
                                누구나, 어떤 현장에서도 설비 이상을 예측하고 예방할 수 있는 환경을 만들었습니다."
                            </p>
                        </div>
                    </div>
                </div>

                {/* 업무 방식의 혁신적 변화 섹션 */}
                <div className="sogini-innovation">
                    <div className="container">
                        <h2 className="sogini-innovation-title">업무 방식의 혁신적 변화</h2>

                        <div className="sogini-innovation-grid">
                            {/* 이전 방식 */}
                            <div className="innovation-card">
                                <h3 className="innovation-subtitle">이전</h3>
                                <ul className="innovation-list">
                                    <li>하루 종일 설비 데이터 모니터링</li>
                                    <li>진동 그래프 일일이 비교</li>
                                    <li>감으로 이상 여부 판단</li>
                                    <li>데이터 기록 작업</li>
                                </ul>
                                <div className="innovation-image">
                                    <img src="https://storage.googleapis.com/myeongseong-homepage-resource/images/products/person1.png" alt="기존 모니터링 방식" />
                                </div>
                            </div>

                            {/* 현재 방식 */}
                            <div className="innovation-card">
                                <h3 className="innovation-subtitle">현재</h3>
                                <ul className="innovation-list">
                                    <li>쏘지니가 자동으로 데이터 수집</li>
                                    <li>AI 예지보전 이상 패턴 탐지</li>
                                    <li>AI가 원인 설명 제공</li>
                                    <li>사람은 검증과 조치에만 집중</li>
                                </ul>
                                <div className="innovation-image">
                                    <img src="https://storage.googleapis.com/myeongseong-homepage-resource/images/products/person2.png" alt="쏘지니 AI 방식" />
                                </div>
                            </div>
                        </div>

                        <div className="sogini-innovation-footer">
                            <p>
                                현장은 "문제 찾기" 대신 <span className="highlight">"해결하기"</span>에 집중할 수 있는 구조로 바뀝니다.
                                이것이 바로 저희가 말하는 "재귀발전형 XAI", 즉 <span className="highlight">스스로 발전하고 스스로 설명하는</span> 경량형 공장 인공지능 플랫폼입니다.
                            </p>
                        </div>
                    </div>
                </div>

                {/* AI 예지보전의 작동 원리 섹션 */}
                <div className="sogini-mechanism">
                    <div className="container">
                        <h2 className="sogini-title">AI예지보전의 작동 원리</h2>

                        <div className="mechanism-flow">
                            {/* Step 1 */}
                            <div className="mechanism-step left">
                                <div className="mechanism-visual">
                                    <div className="mechanism-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="4" y="4" width="16" height="16" rx="2" />
                                            <line x1="8" y1="12" x2="16" y2="12" />
                                            <line x1="8" y1="16" x2="16" y2="16" />
                                            <line x1="8" y1="8" x2="12" y2="8" />
                                        </svg>
                                    </div>
                                    <div className="mechanism-bar"></div>
                                </div>
                                <div className="mechanism-content">
                                    <h3>데이터 수집</h3>
                                    <p>쏘지니 센서가 진동·온도 데이터를 수집</p>
                                </div>
                            </div>

                            {/* Step 2 */}
                            <div className="mechanism-step right">
                                <div className="mechanism-visual">
                                    <div className="mechanism-icon ai-engine">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.55 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
                                            <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.55 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
                                        </svg>
                                    </div>
                                    <div className="mechanism-bar"></div>
                                </div>
                                <div className="mechanism-content">
                                    <h3>패턴 해석</h3>
                                    <p>자체 모델이 데이터를 의미 단위로 해석해 이상 패턴을 탐지</p>
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div className="mechanism-step left">
                                <div className="mechanism-visual">
                                    <div className="mechanism-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="10" cy="10" r="7" />
                                            <line x1="21" y1="21" x2="15" y2="15" />
                                            <circle cx="10" cy="10" r="3" />
                                        </svg>
                                    </div>
                                    <div className="mechanism-bar"></div>
                                </div>
                                <div className="mechanism-content">
                                    <h3>자동 라벨링</h3>
                                    <p>유사한 패턴을 자동으로 찾아 라벨을 전파</p>
                                </div>
                            </div>

                            {/* Step 4 */}
                            <div className="mechanism-step right">
                                <div className="mechanism-visual">
                                    <div className="mechanism-icon result">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </div>
                                    <div className="mechanism-bar"></div>
                                </div>
                                <div className="mechanism-content">
                                    <h3>2단계 검증</h3>
                                    <p>유사도 → 레벨/반복 검사로 거짓양성을 최소화</p>
                                </div>
                            </div>
                        </div>

                        <div className="mechanism-info-box">
                            <div className="info-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                    <line x1="12" y1="8" x2="12" y2="12" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                </svg>
                            </div>
                            <p>사용자가 한번만 해당 문제에 대해 라벨링을 하면, 앞으로 어떤 문제일지 디테일하게 알 수 있습니다.</p>
                        </div>

                        <div className="mechanism-footer">
                            <p>
                                이렇게 축적된 학습 결과는 다음 이상 탐지에 다시 반영되어, 공장 전체가 하나의 <span className="highlight">'생각하는 유기체'</span>처럼 스스로 진단하고 개선하는 구조로 발전합니다.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default SWSection;
