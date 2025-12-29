import React from 'react';

const SoginiViewSection = () => {
    return (
        <section className="sogini-custom-section light-mode" style={{ paddingTop: '0' }}>
            {/* 상단 레이아웃: 이미지와 타이틀 */}
            <div className="sogini-layout" style={{ flexDirection: 'column', minHeight: 'auto' }}>
                {/* 상단 콘텐츠 영역 */}
                <div className="sogini-right-panel" style={{ width: '100%', padding: '6rem 2rem 2rem 2rem', justifyContent: 'center', textAlign: 'center' }}>
                    <div className="sogini-content-container" style={{ margin: '0 auto', textAlign: 'center' }}>
                        <h2 className="sogini-title" style={{ marginBottom: '2rem' }}>쏘지니 뷰 (Sogini View)</h2>
                        <div className="sensor-description" style={{ margin: '0 auto', maxWidth: '800px' }}>
                            <strong>설비의 맥박을 눈으로 확인하다</strong>
                            복잡한 데이터 테이블은 그만.<br />
                            직관적인 그래프와 대시보드로<br />
                            설비의 상태를 한눈에 파악하는 모니터링 시스템입니다.
                        </div>
                    </div>
                </div>

                {/* 하단 이미지 영역 */}
                <div className="sogini-left-panel" style={{ width: '100%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 0 4rem 0' }}>
                    <div className="sogini-image-wrapper" style={{ maxWidth: '1200px', width: '95%', height: 'auto', background: 'transparent', boxShadow: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <img
                            src="soginiview.png"
                            alt="Sogini View Dashboard"
                            onError={(e) => { e.currentTarget.src = '/images/sensor_img1.png' }}
                            style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                        />
                    </div>
                </div>
            </div>

            {/* 제품 기능 리스트: 카드 형태 */}
            <div className="sogini-features-bottom">
                <div className="container">
                    <div className="sogini-features-list three-cols">
                        <div className="sogini-feature-item">
                            <span className="sogini-feature-number">01</span>
                            <div className="sogini-feature-text">
                                <h3>실시간 모니터링</h3>
                                <p>초 단위로 업데이트되는 센서 데이터로 설비의 현재 상태를 실시간 체크</p>
                            </div>
                        </div>

                        <div className="sogini-feature-item">
                            <span className="sogini-feature-number">02</span>
                            <div className="sogini-feature-text">
                                <h3>직관적 시각화</h3>
                                <p>전문가가 아니어도 이해하기 쉬운 차트와 그래프로 데이터 표현</p>
                            </div>
                        </div>

                        <div className="sogini-feature-item">
                            <span className="sogini-feature-number">03</span>
                            <div className="sogini-feature-text">
                                <h3>멀티 디바이스</h3>
                                <p>PC, 태블릿, 모바일 등 어떤 기기에서든 최적화된 화면 제공</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 메시지 및 결론 섹션 */}
            <div className="sogini-message-section">
                <div className="container">
                    <div className="sogini-quote-box">
                        <blockquote>
                            "데이터가 보이는 것만으로도 관리는 쉬워집니다. <br className="mobile-only" />
                            쏘지니 뷰는 보이지 않던 설비의 속마음을 <span className="highlight">가장 직관적인 언어</span>로 보여줍니다."
                        </blockquote>
                    </div>

                    <p className="sogini-footer-text">
                        단순히 값을 보여주는 것을 넘어, 현장 관리자가 즉각적으로 상황을 인지하고 판단할 수 있도록 돕는 것이 쏘지니 뷰의 핵심입니다.
                    </p>

                    <div className="sogini-conclusion">
                        <p>
                            "이제 복잡한 숫자의 나열 대신, 살아있는 그래프를 통해 설비와 대화하세요.
                            쏘지니 뷰가 스마트 팩토리의 눈이 되어드립니다."
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SoginiViewSection;
