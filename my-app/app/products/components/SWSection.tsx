import React from 'react';

const SWSection = () => {
    return (
        <>
            {/* 소지니 뷰 (HMI) 섹션 */}
            <section id="sogini-view" className="sogini-custom-section light-mode" style={{ scrollMarginTop: '100px', backgroundColor: '#ffffff' }}>
                <div className="sogini-layout" style={{ flexDirection: 'column', minHeight: 'auto' }}>
                    {/* 상단 타이틀 영역 */}
                    <div className="sogini-right-panel" style={{ width: '100%', padding: '4rem 2rem 2.5rem 2rem', justifyContent: 'center', textAlign: 'center' }}>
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
                    <div className="sogini-left-panel" style={{ width: '100%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0' }}>
                        <div className="sogini-image-wrapper" style={{ maxWidth: '1200px', width: '100%', height: '480px', background: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,0.08)', borderRadius: '24px', overflow: 'hidden' }}>
                            <img
                                src="/soginiviewMain.png"
                                alt="Sogini View HMI Dashboard"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                </div>

                {/* HMI 상세 기술 섹션 (Tech Deep Dive) */}
                <div className="ai-detail-section" style={{ background: '#ffffff', paddingTop: '4rem', paddingBottom: '6rem' }}>
                    <div className="container">
                        <div className="vision-tech-grid" style={{ gap: '4rem' }}>
                            <div className="vision-content-col" style={{ textAlign: 'center' }}>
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
                        </div>
                    </div>
                </div>
            </section>

            <section className="sogini-custom-section light-mode convergence-bridge" style={{
                padding: '3rem 0',
                borderTop: '1px solid #f1f5f9'
            }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0f172a', marginBottom: '1.2rem', letterSpacing: '-0.02em' }}>
                            연결을 넘어선 <span style={{ color: '#3b82f6' }}>지능의 완성</span>
                        </h2>
                        <p style={{ fontSize: '1.25rem', color: '#64748b', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                            소지니 뷰(HMI)를 통해 확보된 실시간 데이터는<br />
                            이제 명성의 독자적인 AI 엔진과 만나 <strong>'지능형 예지보전'</strong>으로 진화합니다.
                        </p>

                        {/* Connection Visualization */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3rem', marginBottom: '0' }}>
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
                        <div className="sogini-image-wrapper" style={{ maxWidth: '1200px', width: '100%', height: '480px', background: 'transparent', boxShadow: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '24px', overflow: 'hidden' }}>
                            <img
                                src="https://storage.googleapis.com/myeongseong-homepage-resource/images/AIPredicted.png"
                                alt="AI-predicted"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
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

                {/* AI 예지보전의 기술적 매커니즘 섹션 */}
                <div className="sogini-mechanism" style={{ background: '#fFFFFF', padding: '10rem 0' }}>
                    <div className="container">
                        <div className="ai-section-header" style={{ textAlign: 'center', marginBottom: '6rem' }}>
                            <h2 className="sogini-title" style={{ fontSize: '3rem', fontWeight: '850', color: '#0f172a', letterSpacing: '-0.03em' }}>
                                지능형 예지보전의 핵심 알고리즘
                            </h2>
                            <p style={{ fontSize: '1.25rem', color: '#64748b', marginTop: '1.5rem', maxWidth: '800px', margin: '1.5rem auto 0' }}>
                                명성만의 독자적인 딥러닝 엔진은 복잡한 산업 데이터를 의미 있는 지능형 정보로 변환하여
                                설비의 미래 상태를 정확하게 시뮬레이션합니다.
                            </p>
                        </div>

                        <div className="vision-tech-grid" style={{ alignItems: 'center', gap: '6rem' }}>
                            {/* 왼쪽: 알고리즘 시각화 이미지 */}
                            <div className="vision-image-col">
                                <div className="vision-image-wrapper" style={{ borderRadius: '32px', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.12)', border: '1px solid #e2e8f0' }}>
                                    <img src="/ai_mechanism_flow.png" alt="AI Predictive Maintenance Flow Architecture" className="vision-tech-img" style={{ transform: 'scale(1.02)' }} />
                                </div>
                            </div>

                            {/* 오른쪽: 상세 매커니즘 단계 */}
                            <div className="vision-content-col" style={{ textAlign: 'center' }}>
                                <h3 className="vision-sub-title">Advanced Pattern Recognition</h3>
                                <p className="vision-desc">
                                    쏘지니 엣지 디바이스로부터 수집된 초고주파 진동 및 전류 데이터를 딥러닝 잠재 공간(Latent Space)에서 분석합니다.
                                    이를 통해 전문가조차 식별하기 어려운 <strong>미세 결함(Micro-faults)</strong>을 탐지하고 자율 학습을 통해 진단 정밀도를 실시간으로 높여갑니다.
                                </p>
                                <ul className="vision-feature-list">
                                    <li><strong>Continuous Acquisition:</strong> 실시간 신호 동기화 및 고해상도 수집</li>
                                    <li><strong>Autonomous Labeling:</strong> 유사 패턴 매칭을 통한 지능형 자동 레이블링</li>
                                    <li><strong>Dual-Loop Validation:</strong> 물리 기반 임계치와 AI 유사도 방식의 이중 검증</li>
                                </ul>
                            </div>
                        </div>
                        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
                            <p style={{ fontSize: '1.2rem', color: '#64748b', fontStyle: 'italic', fontWeight: '500' }}>
                                "데이터는 숫자에 불과하지만, 명성의 AI를 통과하면 <span style={{ color: '#3b82f6', fontWeight: '700' }}>미래의 생존 전략</span>이 됩니다."
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default SWSection;
