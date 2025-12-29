import React from 'react';

const AIOnDeviceSection = () => {
    return (
        <>
            <section className="sogini-custom-section light-mode ai-on-device-section">
                <div className="sogini-layout">
                    {/* 왼쪽 이미지 영역 */}
                    <div className="sogini-left-panel">
                        <div className="sogini-image-wrapper sensor-mode" style={{ width: '85%', margin: '0 0 0 auto', paddingRight: '2rem' }}>
                            <div className="ai-infographic-mockup" style={{
                                background: '#f8fafc',
                                border: '2px solid #e2e8f0',
                                borderRadius: '20px',
                                padding: '2rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1.5rem',
                                alignItems: 'center'
                            }}>
                                <div style={{ textAlign: 'center', width: '100%', padding: '1rem', background: '#fff', borderRadius: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                                    <h4 style={{ color: '#1e40af', marginBottom: '0.5rem' }}>AI 플랫폼 (HMI & AI)</h4>
                                    <img src="https://storage.googleapis.com/myeongseong-homepage-resource/images/products/gw_industrial_pc.png" alt="Industrial PC" style={{ width: '60%', height: 'auto' }} />
                                </div>
                                <div style={{ fontSize: '2rem', color: '#3b82f6' }}>+</div>
                                <div style={{ textAlign: 'center', width: '100%', padding: '1rem', background: '#fff', borderRadius: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                                    <h4 style={{ color: '#1e40af', marginBottom: '0.5rem' }}>IoT Device</h4>
                                    <img src="https://storage.googleapis.com/myeongseong-homepage-resource/images/products/sogini_comunicationModule.png" alt="IoT Device" style={{ width: '60%', height: 'auto' }} />
                                </div>
                                <div style={{ width: '100%', height: '2px', background: '#e2e8f0' }}></div>
                                <div style={{ textAlign: 'center' }}>
                                    <h4 style={{ color: '#1e40af' }}>Sensor</h4>
                                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '0.5rem' }}>
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <div key={i} style={{ padding: '0.5rem', background: '#e2e8f0', borderRadius: '8px', fontSize: '0.8rem' }}>센서</div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 오른쪽 콘텐츠 영역 */}
                    <div className="sogini-right-panel">
                        <div className="sogini-content-container">
                            <h2 className="sogini-title">AI On-Device</h2>
                            <div className="sensor-description">
                                <strong>So! Gnee 센서, 쏘지니 IoT 모듈, HMI 및 AI를 포함하는 통합 솔루션</strong>
                                <br />
                                하드웨어부터 소프트웨어까지 하나로 통합된 차세대 AI 온디바이스 시스템입니다.
                                <br /><br />
                                <span style={{ color: '#ef4444', fontSize: '1.5rem', fontWeight: '800' }}>"2026년 출시 목표"</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 비교 테이블 */}
                <div className="specification-section" style={{ marginTop: '4rem' }}>
                    <div className="container">
                        <h2 className="mode-table-title">Product Comparison</h2>
                        <div className="table-responsive">
                            <table className="custom-mode-table spec-table">
                                <thead>
                                    <tr>
                                        <th>분류</th>
                                        <th>센서</th>
                                        <th>IoT 모듈</th>
                                        <th>AI 플랫폼 / HMI S/W</th>
                                        <th>산업용 PC</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="spec-label" style={{ fontWeight: '800', backgroundColor: '#f1f5f9' }}>명성 브랜드</td>
                                        <td className="spec-value">So! Gnee 센서</td>
                                        <td className="spec-value">So! Gnee 통합모듈</td>
                                        <td className="spec-value">Gnee AI / So! Gnee View</td>
                                        <td className="spec-value" rowSpan={2} style={{ verticalAlign: 'middle', backgroundColor: '#f8fafc', fontWeight: '800' }}>신규 개발</td>
                                    </tr>
                                    <tr>
                                        <td className="spec-label" style={{ fontWeight: '800', backgroundColor: '#f1f5f9' }}>특징</td>
                                        <td className="spec-value" style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
                                            삼성, LG, 한화 등 대기업군 스마트 팩토리 구축 제조시설 적용 중<br />(3,000개 이상 설치)
                                        </td>
                                        <td className="spec-value" style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
                                            제품 통합을 위한 최적의 솔루션으로 가장 경쟁력 있는 DATA 통합 솔루션
                                        </td>
                                        <td className="spec-value" style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>
                                            "25년 출시" AI 플랫폼 검증 단계이며,<br />So! Gnee View는 확대 적용 중
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default AIOnDeviceSection;
