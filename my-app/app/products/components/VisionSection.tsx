import React from 'react';

const VisionSection = () => {
    return (
        <>
            {/* 머신비전 (Machine Vision) 메인 섹션 */}
            <section id="machine-vision" className="sogini-custom-section light-mode" style={{ scrollMarginTop: '100px', backgroundColor: '#ffffff' }}>
                <div className="sogini-layout" style={{ flexDirection: 'column', minHeight: 'auto' }}>
                    {/* 상단 타이틀 영역 */}
                    <div className="sogini-right-panel" style={{ width: '100%', padding: '4rem 2rem 2.5rem 2rem', justifyContent: 'center', textAlign: 'center' }}>
                        <div className="sogini-content-container" style={{ margin: '0 auto', textAlign: 'center' }}>
                            <h2 className="sogini-title" style={{ marginBottom: '2rem' }}>Machine Vision</h2>
                            <div className="sensor-description" style={{ margin: '0 auto', maxWidth: '800px' }}>
                                <strong>사람의 눈을 넘어선 초정밀 다차원 검사</strong>
                                <br />
                                명성의 머신비전 솔루션은 독자적인 딥러닝 알고리즘과 고성능 광학 시스템을 결합하여<br />
                                0.1mm의 미세 결함부터 복잡한 비정형 이상 패턴까지 실시간으로 완벽하게 감지합니다.<br />
                                생산 라인의 무중단(Zero-Stop) 품질 혁신을 지금 경험하십시오.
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
                            boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
                            borderRadius: '24px',
                            overflow: 'hidden'
                        }}>
                            <img
                                src="/vision_main_v3.png"
                                alt="Advanced AI Machine Vision System"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                </div>

                {/* 핵심 기능 그리드 */}
                <div className="sogini-features-bottom" style={{ borderTop: '1px solid #f1f5f9', background: '#fafafa' }}>
                    <div className="container">
                        <div className="sogini-features-list three-cols">
                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">01</span>
                                <div className="sogini-feature-text">
                                    <h3>Real-time Defect Detection</h3>
                                    <p>초당 60프레임 이상의 고속 촬영 및 실시간 딥러닝 추론을 통한 결함 자동 선별</p>
                                </div>
                            </div>
                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">02</span>
                                <div className="sogini-feature-text">
                                    <h3>Multi-Spectral Analysis</h3>
                                    <p>IR카메라 및 적외선 파장 분석을 활용하여 가시광선 영역에서 보이지 않는 내부 결함 탐지</p>
                                </div>
                            </div>
                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">03</span>
                                <div className="sogini-feature-text">
                                    <h3>Intelligent OCR/Code</h3>
                                    <p>비선형 표면, 반사 구역에서도 99.9% 이상의 정확도로 텍스트 및 바코드 인식</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* AI 기술 상세 섹션 (Grad-CAM Logic) */}
                <div className="ai-detail-section" style={{ background: '#ffffff', paddingTop: '8rem', paddingBottom: '3rem' }}>
                    <div className="container">
                        <div className="ai-section-header" style={{ marginBottom: '5rem' }}>
                            <h2 style={{ color: '#0f172a' }}>딥러닝 기반 이상 탐지 아키텍처</h2>
                            <p style={{ color: '#64748b' }}>Explainable AI (XAI) for Industrial Quality Control</p>
                        </div>
                        <div className="vision-image-col" style={{ marginBottom: '4rem' }}>
                            <div className="vision-image-wrapper">
                                <img src="/vision_ai_logic_v7.png" alt="Deep Learning Anomaly Detection Architecture" className="vision-tech-img" style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }} />
                            </div>
                        </div>
                        <div className="vision-tech-grid" style={{ gap: '6rem', alignItems: 'center' }}>
                            <div className="vision-content-col" style={{ textAlign: 'center' }}>
                                <h3 className="vision-sub-title">설명 가능한 인공지능 (XAI) 기술</h3>
                                <p className="vision-desc">
                                    단순히 '불량' 판정만을 내리는 블랙박스 모델이 아닙니다. <br />
                                    <strong>Grad-CAM</strong> 기술을 적용하여 AI가 이미지의 어느 부분을 근거로 결함이라 판단했는지
                                    히트맵(Heatmap) 형태로 제공합니다. 이를 통해 작업자는 판독 결과의 신뢰성을 확보하고 공정을 개선할 수 있습니다.
                                </p>
                                <ul className="vision-feature-list">
                                    <li><strong>Anomaly Score:</strong> 미세한 변화를 수치화하여 잠재적 불량 예측</li>
                                    <li><strong>Heatmap Visualization:</strong> 결함 부위의 실시간 하이라이트 표시</li>
                                </ul>
                            </div>

                        </div>
                    </div>
                </div>

                {/* 주요 적용 사례 (Application Cases) */}
                <div className="sogini-innovation" style={{ background: '#f8fafc', padding: '3rem 0' }}>
                    <div className="container">
                        <h2 className="sogini-innovation-title" style={{ color: '#0f172a', marginBottom: '4rem', textAlign: 'center' }}>산업 현장 적용 사례</h2>

                        <div className="sogini-innovation-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '4rem' }}>
                            {/* 사례 1: 바이알 용기 */}
                            <div className="innovation-card" style={{ background: '#fff', padding: '0', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0,0,0,0.05)' }}>
                                <div style={{ height: '300px', overflow: 'hidden' }}>
                                    <img src="/vision_vial.png" alt="Vial Inspection" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ padding: '2.5rem' }}>
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '1rem' }}>BIO/의약품 용기 정밀 검사</h3>
                                    <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                                        IR 카메라와 독자 Vision S/W를 결합하여 바이알 및 앰플 내부의 이물질, 균열을 0.1초 내에 전수 검사합니다.
                                    </p>
                                    <ul style={{ color: '#444', fontSize: '0.9rem', paddingLeft: '1.2rem' }}>
                                        <li style={{ marginBottom: '0.5rem' }}>식품/용기 산업 전반 확대 적용 가능</li>
                                        <li>관련 특허 2건 출원 및 산업 현장 검증 완료</li>
                                    </ul>
                                </div>
                            </div>

                            {/* 사례 2: 보호튜브 */}
                            <div className="innovation-card" style={{ background: '#fff', padding: '0', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0,0,0,0.05)' }}>
                                <div style={{ height: '300px', overflow: 'hidden' }}>
                                    <img src="/vision_tube.png" alt="Tube Inspection" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ padding: '2.5rem' }}>
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '1rem' }}>360° 보호튜브 결함 탐지</h3>
                                    <p style={{ color: '#64748b', fontSize: '1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                                        복잡한 형상의 전기배선 보호튜브를 다각도 카메라 링을 통해 사격지대 없이 360도 전방위 실시간 검사합니다.
                                    </p>
                                    <ul style={{ color: '#444', fontSize: '0.9rem', paddingLeft: '1.2rem' }}>
                                        <li style={{ marginBottom: '0.5rem' }}>무정지 실시간 홀/스크래치 탐지</li>
                                        <li>상하좌우 4면 촬상 및 자동 선별 시스템</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 기술적 가치 섹션 */}
                <div className="sogini-message-section" style={{ background: '#ffffff', color: '#1e293b', borderTop: '1px solid #f1f5f9' }}>
                    <div className="container">
                        <div className="sogini-quote-box">
                            <blockquote style={{ color: '#1e293b' }}>
                                "가장 완벽한 품질은 <span className="highlight" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#2563eb' }}>가장 정교한 눈</span>에서 시작됩니다."
                            </blockquote>
                        </div>
                        <p className="sogini-footer-text" style={{ color: '#64748b' }}>
                            명성의 비전 솔루션은 단순한 검사 장비를 넘어, 공정 전체의 데이터를 자산화하고<br />
                            품질 관리의 표준을 재정의하는 동반자가 될 것입니다.
                        </p>
                        <div className="sogini-conclusion" style={{ borderTop: '1px solid #f1f5f9' }}>
                            <p style={{ color: '#0f172a' }}>
                                "결함 제로를 향한 끊임없는 도전, 명성의 비전 기술이 함께합니다."
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default VisionSection;
