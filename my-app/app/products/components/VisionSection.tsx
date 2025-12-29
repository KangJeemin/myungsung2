import React from 'react';

const VisionSection = () => {
    return (
        <section id="machine-vision" className="sogini-custom-section light-mode" style={{ scrollMarginTop: '100px' }}>
            {/* 상단 레이아웃: Hero 영역 */}
            <div className="sogini-layout">
                <div className="sogini-left-panel" style={{ flex: '1.5' }}>
                    <div className="sogini-image-wrapper sensor-mode" style={{ width: '80%', margin: '0 auto' }}>
                        <img src="/vision.png" alt="AI Machine Vision" />
                        <div className="sogini-image-overlay"></div>
                    </div>
                </div>

                <div className="sogini-right-panel" style={{ flex: '1' }}>
                    <div className="sogini-content-container">
                        <h2 className="sogini-title">머신비전 </h2>
                        <div className="sensor-description">
                            <strong>사람의 눈을 넘어선 초정밀 검사</strong>
                            딥러닝 기술을 기반으로 복잡한 환경에서도 미세한 결함을 0.1초 내에 완벽하게 감지하며,
                            생산 라인의 자동화와 품질 혁신을 주도합니다.
                        </div>
                    </div>
                </div>
            </div>

            {/* 주요 응용 기술 카드 */}
            <div className="sogini-features-bottom">
                <div className="container">
                    <div className="sogini-features-list three-cols">
                        <div className="sogini-feature-item">
                            <span className="sogini-feature-number">01</span>
                            <div className="sogini-feature-text">
                                <h3>불량 자동 검출</h3>
                                <p>스크래치, 찍힘, 오염 등 미세 결함을 AI가 학습하여 24시간 실시간으로 감지합니다.</p>
                            </div>
                        </div>

                        <div className="sogini-feature-item">
                            <span className="sogini-feature-number">02</span>
                            <div className="sogini-feature-text">
                                <h3>정밀 치수 측정</h3>
                                <p>비접촉 초정밀 측정을 통해 제품의 규격 준수 여부를 자동으로 판별하고 기록합니다.</p>
                            </div>
                        </div>

                        <div className="sogini-feature-item">
                            <span className="sogini-feature-number">03</span>
                            <div className="sogini-feature-text">
                                <h3>지능형 OCR 인식</h3>
                                <p>곡면이나 반사 구역에서도 텍스트와 바코드를 정확하게 인식하여 이력 관리를 자동화합니다.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 주요 적용 사례 (Application Cases) - 업로드된 이미지 기반 */}
            <div className="sogini-innovation" style={{ background: '#fff' }}>
                <div className="container">
                    <h2 className="sogini-innovation-title">주요 적용 사례 (Application Cases)</h2>

                    <div className="sogini-innovation-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
                        {/* 용기 결함 검사 */}
                        <div className="innovation-card">
                            <h3 className="innovation-subtitle" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>VIAL 용기 결함 검사</h3>
                            <div className="innovation-image" style={{ background: '#f8fafc', padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '8px', flex: 1 }}>
                                <div style={{ textAlign: 'left', fontSize: '0.85rem', color: '#64748b' }}>
                                    <p style={{ fontWeight: 700, color: '#1e293b', marginBottom: '0.5rem' }}>INSPECTION OF INSIDE VIAL CONTAINER</p>
                                    <ul style={{ listStyle: 'disc', paddingLeft: '1.2rem', gap: '0.4rem', display: 'flex', flexDirection: 'column' }}>
                                        <li>IR(Infrared) 카메라와 자체 독자 Vision S/W 결합</li>
                                        <li>BIO·COSMETIC 외 식품·용기 활용 산업 분야 적용</li>
                                        <li>딥러닝 기술 기반의 고도화된 검사 개발 가능</li>
                                        <li>관련 특허 2건 출원 완료</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* 보호튜브 결함 검사 */}
                        <div className="innovation-card">
                            <h3 className="innovation-subtitle" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>전기배선 보호튜브 결함 검사</h3>
                            <div className="innovation-image" style={{ background: '#f8fafc', padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '8px', flex: 1 }}>
                                <div style={{ textAlign: 'left', fontSize: '0.85rem', color: '#64748b' }}>
                                    <p style={{ fontWeight: 700, color: '#1e293b', marginBottom: '0.5rem' }}>INSPECTION OF PROTECTION TUBE DEFECTS</p>
                                    <ul style={{ listStyle: 'disc', paddingLeft: '1.2rem', gap: '0.4rem', display: 'flex', flexDirection: 'column' }}>
                                        <li>미세찍힘, 홀, 스크래치 등 360도 전방위 결함 검사</li>
                                        <li>상하좌우 4면 촬상 및 자동 선별 시스템 구축</li>
                                        <li>무정지(無停止) 실시간 검사로 생산성 유지</li>
                                        <li>화재 등 중대한 오작동 유발 결함 차단</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* OCA 결함 검사 */}
                        <div className="innovation-card">
                            <h3 className="innovation-subtitle" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>OCA 눌림·찍힘 결함 검사</h3>
                            <div className="innovation-image" style={{ background: '#f8fafc', padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '8px', flex: 1 }}>
                                <div style={{ textAlign: 'left', fontSize: '0.85rem', color: '#64748b' }}>
                                    <p style={{ fontWeight: 700, color: '#1e293b', marginBottom: '0.5rem' }}>OCA(Optically Clear Adhesive) DEFECT INSPECTION</p>
                                    <ul style={{ listStyle: 'disc', paddingLeft: '1.2rem', gap: '0.4rem', display: 'flex', flexDirection: 'column' }}>
                                        <li>Panel과 Touch Screen 등 부품 간의 투명접착 소재 검사</li>
                                        <li>화면 깨짐, 터치 반응성 불량 등을 유발하는 결함 탐지</li>
                                        <li>찍힘, 눌림, 스크래치, 기포 등 미세 불량 정밀 검수</li>
                                        <li>Roll to Roll 공정 및 자체 개발 S/W 적용</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 메시지 섹션 */}
            <div className="sogini-message-section">
                <div className="container">
                    <div className="sogini-quote-box">
                        <blockquote>
                            "가장 정교한 눈으로 가장 안전한 품질을 보증합니다. <br className="mobile-only" />
                            명성에이엔티의 비전 솔루션이 <span className="highlight">품질 관리에 대한 갈증</span>을 시원하게 해결해 드립니다."
                        </blockquote>
                    </div>
                    <p className="sogini-footer-text">
                        이미 다양한 산업 분야에서 검증된 명성의 비전 S/W와 하드웨어 통합 기술은
                        현장의 복잡한 요구사항에 맞춘 최적화된 결과물을 제공합니다.
                    </p>
                    <div className="sogini-conclusion">
                        <p>
                            "결함 없는 공정, 멈추지 않는 생산라인.
                            우리가 만드는 비전 기술은 혁신을 넘어 표준이 됩니다."
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VisionSection;
