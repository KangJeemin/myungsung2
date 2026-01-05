import React from 'react';

const AIOnDeviceSection = () => {
    return (
        <section className="ai-detail-section ondevice-ai-section" style={{ scrollMarginTop: '100px', background: '#f8fafc' }}>
            <div className="container">
                {/* Header */}
                <div className="ai-section-header">
                    <h2>AI On-Device</h2>
                    <p>On-Premise AI Total Solution for Secure Smart Factories</p>
                </div>



                {/* Intro Block */}
                <div className="vision-intro-block">
                    <p className="intro-text">
                        <strong>AI On-Device</strong>는 클라우드 없이 공장 내부에 구축되는 <strong>온프레미스(On-Premise) 토탈 솔루션</strong>입니다.
                        기존의 소프트웨어 모니터링 시스템(HMI)에 강력한 AI 엔진을 결합하여, 단순 관제를 넘어 <strong>설비의 미래 상태를 예측하고 판단</strong>합니다.
                    </p>
                    <p className="intro-text-sub">
                        외부 네트워크 연결이 필요 없는 <strong>폐쇄망 환경</strong>에서 데이터 보안을 완벽하게 유지하며,
                        실시간으로 수집된 방대한 데이터를 현장에서 즉시 분석하여 예지보전을 고도화합니다.
                    </p>
                </div>
                {/* Legacy Integration Image (User's ondevice.png) */}
                <div className="ai-ondevice-legacy-wrapper" style={{ marginTop: '5rem', marginBottom: '5rem', textAlign: 'center' }}>
                    <div style={{
                        maxWidth: '900px',
                        margin: '0 auto',
                        background: '#ffffff',
                        borderRadius: '24px',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.05)',
                        padding: '3rem',
                        border: '1px solid #e2e8f0'
                    }}>
                        <img src="/ondevice.png" alt="AI On-Device Product Lineup" style={{ width: '100%', height: 'auto', borderRadius: '12px' }} />
                        <p style={{ marginTop: '2rem', color: '#64748b', fontSize: '1.1rem', lineHeight: '1.6' }}>
                            쏘지니 스마트 센서, IoT 통신 모듈, 그리고 AI HMI가 결합된 명성에이앤티만의 <strong>On-Premise Total Care Solution</strong>입니다.
                        </p>
                    </div>
                </div>

                {/* Tech & Image Grid 1: Local Data Flow */}
                <div className="ai-section-header" style={{ marginBottom: '4rem', marginTop: '8rem' }}>
                    <h2 style={{ color: '#0f172a' }}>독립형 엣지 AI 아키텍처</h2>
                    <p style={{ color: '#64748b' }}>Cloud-Free Operation & Perfect Data Sovereignty</p>
                </div>
                <div className="vision-tech-grid">
                    <div className="vision-content-col">
                        <h3 className="vision-sub-title">보안에 완벽한 로컬 AI 시스템</h3>
                        <p className="vision-desc">
                            현장의 센서 데이터가 외부 서버를 거치지 않고, 사내 로컬망의 <strong>AI 엣지 디바이스</strong>에서 직접 처리됩니다.
                            데이터 유출 걱정 없이 가장 안전하고 빠른 AI 예지보전 환경을 제공합니다.
                        </p>
                        <ul className="vision-feature-list">
                            <li>
                                <strong>No Cloud Dependency:</strong> 인터넷 단절 시에도 100% 정상 작동 보장
                            </li>
                            <li>
                                <strong>Zero Latency:</strong> 엣지 단에서의 즉각적인 판단 및 제어 신호 출력
                            </li>
                            <li>
                                <strong>Data Security:</strong> 민감한 제조 데이터의 외부 유출 원천 차단
                            </li>
                        </ul>
                    </div>
                    <div className="vision-image-col">
                        <div className="vision-image-wrapper">
                            <img src="/ai_ondevice_local_flow.png" alt="Local AI On-Device Data Flow" className="vision-tech-img" />
                        </div>
                    </div>
                </div>

                {/* Tech & Image Grid 2: Hardware NPU & HMI Integration */}
                <div className="vision-tech-grid reverse-mobile">
                    <div className="vision-image-col">
                        <div className="vision-image-wrapper">
                            <img src="/ai_ondevice_chip.png" alt="AI Neural Processing Unit" className="vision-tech-img" />
                        </div>
                    </div>
                    <div className="vision-content-col">
                        <h3 className="vision-sub-title">HMI + AI 융합 솔루션</h3>
                        <p className="vision-desc">
                            기존의 HMI(Human Machine Interface)가 <strong>AI 전용 NPU(Neural Processing Unit)</strong>와 만났습니다.
                            작업자는 익숙한 모니터링 화면에서 AI가 분석한 <strong>고장 예측 확률</strong>과 <strong>이상 원인</strong>을 직관적으로 확인할 수 있습니다.
                        </p>
                        <p className="vision-desc">
                            단순한 데이터 시각화를 넘어, 스스로 판단하고 작업자에게 최적의 솔루션을 제안하는 <strong>지능형 관제 시스템</strong>입니다.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AIOnDeviceSection;
