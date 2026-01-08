import React from 'react';
import CommunicationModuleSection from './CommunicationModuleSection';
import AIOnDeviceSection from './AIOnDeviceSection';

const HWSection = () => {
    return (
        <>
            <AIOnDeviceSection />
            <section id="hw-section" className="sogini-custom-section light-mode" style={{ scrollMarginTop: '100px', backgroundColor: '#ffffff' }}>
                <div className="sogini-layout" style={{ backgroundColor: '#ffffff' }}>
                    {/* 왼쪽 이미지 영역 */}
                    <div className="sogini-left-panel" style={{ flex: '1.5' }}>
                        <div className="sogini-image-wrapper sensor-mode" style={{ width: '80%', margin: '0 auto', backgroundColor: '#FFFFFF', borderRadius: '20px', padding: '2rem' }}>
                            <img src="/sensor_white2.png" alt="Smart Vibration Sensor" />
                        </div>
                    </div>

                    {/* 오른쪽 콘텐츠 영역 */}
                    <div className="sogini-right-panel" style={{ flex: '1' }}>
                        <div className="sogini-content-container">
                            <h2 className="sogini-title">스마트 센서</h2>
                            <div className="sensor-description">
                                <strong>High-Precision Data Acquisition</strong>
                                <br />
                                설비 예지보전의 첫 단계는 정확한 데이터 수집입니다.<br />
                                3축 가속도 센서를 통해 미세한 진동까지 포착하여<br />
                                통신 모듈로 무결성 데이터를 전송하는 핵심 감지 장치입니다.
                            </div>
                        </div>
                    </div>
                </div>

                {/* 제품 기능 리스트 */}
                <div className="sogini-features-bottom">
                    <div className="container">
                        <div className="sogini-features-list three-cols">
                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">01</span>
                                <div className="sogini-feature-text">
                                    <h3>3-Axis Sensing</h3>
                                    <p>X, Y, Z 3축 동시 측정</p>
                                </div>
                            </div>
                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">02</span>
                                <div className="sogini-feature-text">
                                    <h3>High Sensitivity</h3>
                                    <p>1mg 단위의 미세 진동 감지</p>
                                </div>
                            </div>
                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">03</span>
                                <div className="sogini-feature-text">
                                    <h3>Real-Time DAQ</h3>
                                    <p>실시간 데이터 수집 및 전송</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tech Deep Dive Section - Added below existing content */}
                <div className="ai-detail-section" style={{ background: '#ffffff', paddingTop: '4rem', paddingBottom: '4rem' }}>
                    <div className="container">
                        <div className="ai-section-header" style={{ marginBottom: '4rem' }}>
                            <h2 style={{ color: '#0f172a' }}>고도화된 센서 기술</h2>
                            <p style={{ color: '#64748b' }}>Industrial Grade Durability & Precision Engineering</p>
                        </div>

                        {/* Detail Grid 1: Structure */}
                        <div className="vision-tech-grid">
                            <div className="vision-image-col">
                                <div className="vision-image-wrapper">
                                    <img src="/smart_sensor_structure_v4.png" alt="Advanced Rectangular Sensor with Energy Connectivity" className="vision-tech-img" style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                                </div>
                            </div>
                            <div className="vision-content-col" style={{ textAlign: 'center' }}>
                                <h3 className="vision-sub-title">산업용 내구성 설계</h3>
                                <p className="vision-desc">
                                    거친 현장 환경에서도 견딜 수 있도록 <strong>IP67 등급</strong>의 방수·방진 하우징을 적용했습니다.
                                    스테인리스 스틸 바디와 특수 오링 처리를 통해 고온, 다습, 먼지가 많은 제조 현장에서도
                                    반영구적인 수명을 보장합니다.
                                </p>
                                <ul className="vision-feature-list">
                                    <li><strong>Rugged Housing:</strong> 외부 충격 및 오염 차단</li>
                                    <li><strong>MEMS Chip:</strong> 초소형 고정밀 반도체 센서 탑재</li>
                                </ul>
                            </div>
                        </div>

                        {/* Detail Grid 2: Sensing & Transmission */}
                        <div className="vision-tech-grid reverse-mobile" style={{ marginTop: '5rem' }}>
                            <div className="vision-image-col">
                                <div className="vision-image-wrapper">
                                    <img src="/smart_sensor_sensing.png" alt="Vibration Sensing Visualization" className="vision-tech-img" style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                                </div>
                            </div>
                            <div className="vision-content-col" style={{ textAlign: 'center' }}>
                                <h3 className="vision-sub-title">정밀 진동 감지 및 데이터 전송</h3>
                                <p className="vision-desc">
                                    모터와 베어링에서 발생하는 비정상적인 진동 패턴을 <strong>X, Y, Z 3축</strong>으로 입체적으로 분석합니다.
                                    수집된 아날로그 진동 신호는 노이즈 필터링을 거쳐 <strong>통신 모듈</strong>로 즉시 전달되어,
                                    전체 예지보전 시스템의 기초 데이터로 활용됩니다.
                                </p>
                                <ul className="vision-feature-list">
                                    <li><strong>Broad Bandwidth:</strong> 저주파부터 고주파까지 폭넓은 대역 감지</li>
                                    <li><strong>Signal Integrity:</strong> 손실 없는 신호 변환 및 전송</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
            <CommunicationModuleSection />
        </>
    );
};

export default HWSection;
