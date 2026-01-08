import React from 'react';

const AIOnDeviceSection = () => {
    return (
        <section className="sogini-custom-section light-mode ondevice-ai-section" style={{ scrollMarginTop: '100px', backgroundColor: '#ffffff' }}>
            <div className="sogini-layout" style={{ flexDirection: 'column', minHeight: 'auto' }}>
                {/* 상단 타이틀 영역 */}
                <div className="sogini-right-panel" style={{ width: '100%', padding: '4rem 2rem 2.5rem 2rem', justifyContent: 'center', textAlign: 'center' }}>
                    <div className="sogini-content-container" style={{ margin: '0 auto', textAlign: 'center' }}>
                        <h2 className="sogini-title" style={{ marginBottom: '2rem' }}>AI On-Device</h2>
                        <div className="sensor-description" style={{ margin: '0 auto', maxWidth: '800px' }}>
                            <strong>설비의 미래를 예지보전으로</strong>
                            <br />
                            AI On-Device는 클라우드 없이 공장 내부에 구축되는 온프레미스(On-Premise) 토탈 솔루션입니다.
                            기존의 소프트웨어 모니터링 시스템(HMI)에 강력한 AI 엔진을 결합하여, 단순 관제를 넘어 설비의 미래 상태를 예측하고 판단합니다.
                        </div>
                    </div>
                </div>

                {/* 메인 이미지 영역 */}
                <div className="sogini-left-panel" style={{ width: '100%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 0 1rem 0' }}>
                    <div className="sogini-image-wrapper" style={{
                        maxWidth: '1200px',
                        width: '100%',
                        height: '480px',
                        background: '#fff',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                        borderRadius: '24px',
                        overflow: 'hidden'
                    }}>
                        <img
                            src="/ondevice.png"
                            alt="AI On-Device Product Lineup"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="ai-detail-section" style={{ backgroundColor: '#ffffff', paddingTop: '4rem' }}>
                <div className="container" style={{ backgroundColor: '#ffffff' }}>
                    {/* Tech & Image Grid 1: Local Data Flow */}
                    <div className="ai-section-header" style={{ marginBottom: '4rem' }}>
                        <h2 style={{ color: '#0f172a' }}>독립형 엣지 AI 아키텍처</h2>
                        <p style={{ color: '#64748b' }}>Cloud-Free Operation & Perfect Data Sovereignty</p>
                    </div>
                    <div className="vision-tech-grid">
                        <div className="vision-image-col">
                            <div className="vision-image-wrapper">
                                <img src="/ai_ondevice_local_flow.png" alt="Local AI On-Device Data Flow" className="vision-tech-img" />
                            </div>
                        </div>
                        <div className="vision-content-col">
                            <h3 className="vision-sub-title">보안에 완벽한 로컬 AI 시스템</h3>
                            <p className="vision-desc">
                                현장의 센서 데이터가 외부 서버를 거치지 않고, 사내 로컬망의 <strong>AI 엣지 디바이스</strong>에서 직접 처리됩니다.
                                데이터 유출 걱정 없이 가장 안전하고 빠른 AI 예지보전 환경을 제공합니다.
                            </p>
                            <ul className="vision-feature-list">
                                <li style={{ backgroundColor: '#f3f4f6', padding: '1rem', borderRadius: '12px' }}>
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
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AIOnDeviceSection;
