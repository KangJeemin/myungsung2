import React from 'react';

const ElectricControlSection = () => {
    return (
        <>
            {/* 전기 및 제어공사 (Electrical & Automation) 섹션 */}
            <section id="electric-control-section" className="sogini-custom-section light-mode" style={{ scrollMarginTop: '100px', backgroundColor: '#ffffff' }}>
                <div className="sogini-layout" style={{ flexDirection: 'column', minHeight: 'auto' }}>
                    {/* 상단 타이틀 영역 */}
                    <div className="sogini-right-panel" style={{ width: '100%', padding: '6rem 2rem 2rem 2rem', justifyContent: 'center', textAlign: 'center' }}>
                        <div className="sogini-content-container" style={{ margin: '0 auto', textAlign: 'center' }}>
                            <h2 className="sogini-title" style={{ marginBottom: '2rem' }}>전기·제어 및 자동화 솔루션</h2>
                            <div className="sensor-description" style={{ margin: '0 auto', maxWidth: '850px' }}>
                                <strong>스마트 팩토리의 기반이 되는 고신뢰성 전기·통신 인프라 구축</strong>
                                <br />
                                명성의 전기 및 제어 솔루션은 센서 장착부터 고도의 제어 시스템 설계, MES 연동을 위한 통신 공사까지
                                <br />
                                모든 산업 현장의 기초가 되는 인프라를 안전하고 효율적으로 제공합니다.
                            </div>
                        </div>
                    </div>

                    {/* 메인 히어로 이미지 (Wide Banner Style) */}
                    <div className="sogini-left-panel" style={{ width: '100%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 0 6rem 0' }}>
                        <div className="sogini-image-wrapper" style={{
                            maxWidth: '1100px',
                            width: '90%',
                            height: 'auto',
                            maxHeight: '450px',
                            background: '#fff',
                            boxShadow: '0 30px 60px rgba(0,0,0,0.1)',
                            borderRadius: '32px',
                            overflow: 'hidden'
                        }}>
                            <img
                                src="/electric_hero.png"
                                alt="Professional Industrial Control Panels"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
                            />
                        </div>
                    </div>
                </div>

                {/* 1. 전기공사 (Electric Construction) 상세 상세 */}
                <div className="engineering-detail-section" style={{ background: '#fafafa', padding: '8rem 0', borderTop: '1px solid #f1f5f9' }}>
                    <div className="container" style={{ maxWidth: '1200px' }}>
                        <div className="vision-tech-grid" style={{ gap: '6rem', alignItems: 'center' }}>
                            <div className="vision-image-col">
                                <div className="vision-image-wrapper" style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 25px 50px rgba(0,0,0,0.1)' }}>
                                    <img src="/electric_detail.png" alt="Precision Wiring & Construction" className="vision-tech-img" />
                                </div>
                            </div>
                            <div className="vision-content-col">
                                <div style={{ fontSize: '0.875rem', fontWeight: '700', color: '#2563eb', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Infrastructure Excellence</div>
                                <h3 className="vision-sub-title" style={{ fontSize: '2.2rem', marginBottom: '2rem' }}>고성능 전기·통신 인프라 시공</h3>
                                <p className="vision-desc" style={{ fontSize: '1.15rem', lineHeight: '1.8' }}>
                                    공장 및 대형 설비가 고도의 기능을 안정적으로 발휘할 수 있도록 최적의 <strong>전력 인프라와 제어 시스템</strong>을 계획하고 구축합니다.
                                </p>
                                <ul className="vision-feature-list" style={{ marginTop: '2.5rem' }}>
                                    <li style={{ marginBottom: '1.2rem' }}>
                                        <h4 style={{ color: '#1e293b', marginBottom: '0.4rem' }}>토탈 엔지니어링 시스템</h4>
                                        <span style={{ color: '#64748b' }}>운전·관리의 절약화, 에너지 절감 및 안전 확보를 위한 계측·제어기기를 통합 제어합니다.</span>
                                    </li>
                                    <li>
                                        <h4 style={{ color: '#1e293b', marginBottom: '0.4rem' }}>MES/스마트 팩토리 통신 공사</h4>
                                        <span style={{ color: '#64748b' }}>데이터 수집의 기초가 되는 고속 통신망 포설 및 고정밀 설비 전기 공사를 전문적으로 수행합니다.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. 자동제어 솔루션 (Auto Control) 상세 상세 */}
                <div className="engineering-detail-section" style={{ background: '#ffffff', padding: '8rem 0' }}>
                    <div className="container" style={{ maxWidth: '1200px' }}>
                        <div className="vision-tech-grid" style={{ gap: '6rem', alignItems: 'center', flexDirection: 'row-reverse' }}>
                            <div className="vision-image-col">
                                <div className="vision-image-wrapper" style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 25px 50px rgba(0,0,0,0.08)' }}>
                                    <img src="/auto_control_concept.png" alt="Automatic Control Integration" className="vision-tech-img" />
                                </div>
                            </div>
                            <div className="vision-content-col">
                                <div style={{ fontSize: '0.875rem', fontWeight: '700', color: '#0891b2', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Smart Automation</div>
                                <h3 className="vision-sub-title" style={{ fontSize: '2.2rem', marginBottom: '2rem' }}>지능형 자동제어 솔루션</h3>
                                <p className="vision-desc" style={{ fontSize: '1.15rem', lineHeight: '1.8' }}>
                                    <strong>생산 공정의 완전 자동화</strong>를 통해 인적 개입을 최소화하고 리스크를 사전에 차단합니다. 일정한 품질의 제품을 대량으로 생산하기 위한 최적의 로직을 설계합니다.
                                </p>
                                <ul className="vision-feature-list" style={{ marginTop: '2.5rem' }}>
                                    <li style={{ marginBottom: '1.2rem' }}>
                                        <h4 style={{ color: '#1e293b', marginBottom: '0.4rem' }}>자율 생산 시스템 구축</h4>
                                        <span style={{ color: '#64748b' }}>제품 설계부터 품질 검사, 장애 발견 및 복구까지 전 과정을 자동으로 처리합니다.</span>
                                    </li>
                                    <li>
                                        <h4 style={{ color: '#1e293b', marginBottom: '0.4rem' }}>생산성 극대화 및 품질 표준화</h4>
                                        <span style={{ color: '#64748b' }}>짧은 시간 내 대량 생산을 실현하며, 사람의 편차 없는 균일한 고품질 결과물을 보장합니다.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 대응 범위 타임라인 스타일 */}
                <div className="sogini-conclusion" style={{ padding: '8rem 0', textAlign: 'center', background: '#f8fafc', borderTop: '1px solid #f1f5f9' }}>
                    <div className="container">
                        <h3 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '4rem', color: '#0f172a' }}>엔지니어링 풀-프레임워크</h3>
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '4rem' }}>
                            {['공정 진단', '전기 설계', '자재 선정', '제어반 제작', '현장 시공', '시운전', '유지관리'].map((step, idx) => (
                                <React.Fragment key={idx}>
                                    <div style={{
                                        background: '#fff',
                                        padding: '1.5rem 2rem',
                                        borderRadius: '16px',
                                        boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
                                        border: '1px solid #e2e8f0',
                                        fontWeight: '700',
                                        color: '#334155'
                                    }}>
                                        {step}
                                    </div>
                                    {idx < 6 && <div style={{ color: '#cbd5e1', fontSize: '1.5rem' }}>→</div>}
                                </React.Fragment>
                            ))}
                        </div>
                        <p style={{ fontSize: '1.3rem', color: '#475569', lineHeight: '1.8', maxWidth: '900px', margin: '0 auto' }}>
                            명성에이앤티는 각 분야의 전문 엔지니어링 팀이 <span style={{ color: '#2563eb', fontWeight: '700' }}>전 과정을 직접 수행</span>하며,
                            산업 현장의 특성에 맞춘 고품질 결과물을 약속합니다.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ElectricControlSection;
