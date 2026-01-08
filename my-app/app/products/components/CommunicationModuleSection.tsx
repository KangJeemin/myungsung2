import React from 'react';

const CommunicationModuleSection = () => {
    return (
        <>
            <section className="sogini-custom-section light-mode communication-module-section" style={{ paddingTop: '0', marginTop: '0', backgroundColor: '#ffffff' }}>
                <div className="sogini-layout" style={{ backgroundColor: '#ffffff' }}>
                    {/* 왼쪽 이미지 영역 */}
                    <div className="sogini-left-panel" style={{ flex: '1.5' }}>
                        <div className="sogini-image-wrapper sensor-mode" style={{ width: '80%', margin: '0 auto', backgroundColor: '#FFFFFF', borderRadius: '20px', padding: '2rem' }}>
                            <img src="module.png" alt="Communication Module" onError={(e) => { e.currentTarget.src = '/images/sensor_img1.png' }} />
                            {/* <div className="sogini-image-overlay"></div> */}
                        </div>
                    </div>

                    {/* 오른쪽 콘텐츠 영역 */}
                    <div className="sogini-right-panel" style={{ flex: '1' }}>
                        <div className="sogini-content-container">
                            <h2 className="sogini-title">통신 모듈</h2>
                            <div className="sensor-description">
                                <strong>Smart Sensor Gateway & Connectivity Hub</strong>
                                <br />
                                흩어진 현장의 센서 데이터를 하나로 묶는 지능형 허브입니다.<br />
                                8채널의 다중 데이터 입력을 지원하며, 유무선 하이브리드 통신을 통해<br />
                                빈틈없는 통합 모니터링 환경을 구축합니다.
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
                                    <h3>8-Channel Input</h3>
                                    <p>진동(4ch) + 전압(4ch) 동시 수집</p>
                                </div>
                            </div>
                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">02</span>
                                <div className="sogini-feature-text">
                                    <h3>Hybrid Network</h3>
                                    <p>Ethernet / WiFi / RS485 지원</p>
                                </div>
                            </div>
                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">03</span>
                                <div className="sogini-feature-text">
                                    <h3>Easy Setup</h3>
                                    <p>웹 기반 모니터링 및 설정</p>
                                </div>
                            </div>
                            <div className="sogini-feature-item">
                                <span className="sogini-feature-number">04</span>
                                <div className="sogini-feature-text">
                                    <h3>Edge Processing</h3>
                                    <p>데이터 전처리 및 최적화</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tech Deep Dive Section */}
                <div className="ai-detail-section" style={{ background: '#ffffff', paddingTop: '4rem', paddingBottom: '4rem' }}>
                    <div className="container">
                        <div className="ai-section-header" style={{ marginBottom: '4rem' }}>
                            <h2 style={{ color: '#0f172a' }}>고도화된 연결 아키텍처 </h2>
                            <p style={{ color: '#64748b' }}>Universal Compatibility & Hybrid Data Transmission</p>
                        </div>

                        {/* Detail Grid 1: Hub */}
                        <div className="vision-tech-grid">
                            <div className="vision-image-col">
                                <div className="vision-image-wrapper">
                                    <img src="/comm_module_hub.png" alt="Multi-Channel Connectivity Hub" className="vision-tech-img" style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                                </div>
                            </div>
                            <div className="vision-content-col" style={{ textAlign: 'center' }}>
                                <h3 className="vision-sub-title">모든 센서를 연결하는 통합 허브</h3>
                                <p className="vision-desc">
                                    서로 다른 규격의 산업용 센서들을 하나의 모듈에 연결하십시오.
                                    <strong>4-20mA 전류 루프</strong>와 <strong>0-5V 아날로그 전압</strong>을 모두 지원하여,
                                    진동 센서뿐만 아니라 온도, 압력, 유량계 등 다양한 계측 장비와 호환됩니다.
                                </p>
                                <ul className="vision-feature-list">
                                    <li><strong>Multi-Channel:</strong> 최대 8개의 센서 동시 연결 및 데이터 처리</li>
                                    <li><strong>Universal Input:</strong> 다양한 아날로그 신호 규격 완벽 지원</li>
                                </ul>
                            </div>
                        </div>

                        {/* Detail Grid 2: Architecture */}
                        <div className="vision-tech-grid reverse-mobile" style={{ marginTop: '5rem' }}>
                            <div className="vision-image-col">
                                <div className="vision-image-wrapper">
                                    <img src="/comm_module_architecture.png" alt="Signal Processing Architecture" className="vision-tech-img" style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                                </div>
                            </div>
                            <div className="vision-content-col" style={{ textAlign: 'center' }}>
                                <h3 className="vision-sub-title">하이브리드 신호 변환 기술</h3>
                                <p className="vision-desc">
                                    아날로그 신호를 <strong>고해상도 디지털 데이터</strong>로 실시간 변환(ADC)하여 네트워크로 전송합니다.
                                    현장 상황에 따라 <strong>유선(Ethernet, RS485)</strong>과 <strong>무선(WiFi)</strong> 방식을 자유롭게 선택할 수 있어,
                                    복잡한 공장 내부에서도 끊김 없는 데이터 흐름을 보장합니다.
                                </p>
                                <ul className="vision-feature-list">
                                    <li><strong>Edge Processing:</strong> 노이즈 제거 및 데이터 패킷 최적화</li>
                                    <li><strong>Dual Path:</strong> 유선망 단절 시 무선망 자동 전환 (Option)</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>


            </section >
        </>
    );
};

export default CommunicationModuleSection;
