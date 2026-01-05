'use client';

import React from 'react';

const AISection = () => {
    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const offset = 120;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <>
            <section id="ai-tech-section" className="sogini-custom-section light-mode" style={{ scrollMarginTop: '100px' }}>
                <div className="container">
                    <div className="ai-intro-v-stack">
                        {/* 상단 텍스트 영역 */}
                        <div className="ai-intro-text-center">
                            <h2 className="sogini-title">AI 솔루션</h2>
                            <div className="sensor-description">
                                <strong>다양한 산업 현장에 최적화된 맞춤형 AI 모델</strong>
                                명성에이앤티는 설비의 특성과 데이터의 성격에 따라
                                가장 적합한 알고리즘을 적용하여 최고의 예측 정확도를 보장합니다.
                            </div>
                        </div>
                        {/* 4AI Image Section */}
                        <div className="ai-main-visual">
                            <img src="/AI_4_Equal_Pillars_Wide.png" alt="4 Pillars of AI: Time Series, Vision, RL, LLM" className="ai-full-image" />
                        </div>
                        {/* 4 Feature Cards */}
                        <div className="ai-category-buttons-horizontal">
                            <div
                                className="category-card-interactive"
                                onClick={() => scrollToSection('ai-equipment')}
                            >
                                <div className="category-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                                    </svg>
                                </div>
                                <div className="category-card-content">
                                    <h3>Time Series</h3>
                                </div>
                            </div>
                            <div
                                className="category-card-interactive"
                                onClick={() => scrollToSection('ai-inspection')}
                            >
                                <div className="category-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                        <circle cx="12" cy="12" r="3" />
                                    </svg>
                                </div>
                                <div className="category-card-content">
                                    <h3>Vision</h3>
                                </div>
                            </div>
                            <div
                                className="category-card-interactive"
                                onClick={() => scrollToSection('ai-operation')}
                            >
                                <div className="category-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                        <path d="M12 8v4" />
                                        <path d="M12 16h.01" />
                                    </svg>
                                </div>
                                <div className="category-card-content">
                                    <h3>RL (Reinforcement Learning)</h3>
                                </div>
                            </div>
                            <div
                                className="category-card-interactive"
                                onClick={() => scrollToSection('ai-management')}
                            >
                                <div className="category-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                        <line x1="8" y1="7" x2="16" y2="7" />
                                        <line x1="8" y1="11" x2="16" y2="11" />
                                    </svg>
                                </div>
                                <div className="category-card-content">
                                    <h3>LLM</h3>
                                </div>
                            </div>
                        </div>


                    </div>
                </div>
            </section>

            {/* Equipment Section */}
            <section id="ai-equipment" className="ai-detail-section equipment-ai-section" style={{ scrollMarginTop: '100px' }}>
                <div className="container">
                    {/* Header */}
                    <div className="ai-section-header">
                        <h2>시계열 AI (설비)</h2>
                        <p>고해상도 다변량 시계열 기반 설비 상태 모니터링</p>
                    </div>

                    {/* Intro Block */}
                    <div className="equipment-intro-block">
                        <p className="intro-text">
                            우리 회사는 설비 운영 환경에서 생성되는 <strong>고해상도 다변량 시계열(Multivariate Time Series)</strong> 데이터를 기반으로,
                            통계적 특성과 시계열 패턴을 동시에 학습하는 <strong>모델 기반 이상 감지(Model-based Anomaly Detection)</strong> 체계를 구축했습니다.
                        </p>
                        <p className="intro-text-sub">
                            설비에서 수집되는 온도, 진동, 전류, 압력 등의 센서 데이터는 시간에 따른 비정상성(Non-stationarity)과 분포 이동(Data Drift)을 포함합니다.
                            우리는 이러한 불확실성을 고려하여 단순 임계값이 아닌 동적 기준선을 통해 정밀한 상태 진단을 수행합니다.
                        </p>
                    </div>

                    {/* Tech & Image Grid 1: Analysis Wave */}
                    <div className="equipment-tech-grid reverse-mobile">
                        <div className="equipment-content-col">
                            <h3 className="equipment-sub-title">시계열 패턴 정밀 분석</h3>
                            <p className="equipment-desc">
                                설비 데이터의 <strong>주기성(Seasonality), 추세(Trend), 잔차(Residual)</strong> 성분을 분해하고 분석하여,
                                정상 운전 패턴에서 벗어나는 미세한 이상 징후를 조기에 포착합니다.
                            </p>
                            <ul className="equipment-feature-list">
                                <li>
                                    <strong>다변량 상관관계 분석:</strong> 센서 간 상호작용 및 영향도 파악
                                </li>
                                <li>
                                    <strong>노이즈 강건성:</strong> 현장 노이즈 환경에서도 안정적인 탐지
                                </li>
                                <li>
                                    <strong>동적 임계값:</strong> 운전 조건 변화에 따른 유연한 기준 적용
                                </li>
                            </ul>
                        </div>
                        <div className="equipment-image-col">
                            <div className="equipment-image-wrapper">
                                <img src="/timeseries_analysis_wave.png" alt="Multivariate Time Series Analysis" className="equipment-tech-img" />
                            </div>
                        </div>
                    </div>

                    {/* Tech & Image Grid 2: Architecture */}
                    <div className="equipment-tech-grid">
                        <div className="equipment-image-col">
                            <div className="equipment-image-wrapper">
                                <img src="/timeseries_architecture.png" alt="AI Data Processing Pipeline" className="equipment-tech-img" />
                            </div>
                        </div>
                        <div className="equipment-content-col">
                            <h3 className="equipment-sub-title">데이터 처리 파이프라인</h3>
                            <p className="equipment-desc">
                                센서 데이터 수집부터 전처리, 모델 추론, 알림 생성에 이르는 <strong>End-to-End 파이프라인</strong>을 통해
                                실시간으로 설비 상태를 감시하고, 위험 수준에 따른 단계별 알림을 제공합니다.
                            </p>
                            <p className="equipment-desc">
                                또한, <strong>상태 공간 모델링(State Space Modeling)</strong>을 통해 장·단기 의존성을 반영하고,
                                지속적인 재학습(Retraining) 프로세스를 통해 모델의 정확도를 유지합니다.
                            </p>
                        </div>
                    </div>

                    {/* Conclusion Box */}
                    <div className="equipment-conclusion-box">
                        <h3>전문적 데이터 엔지니어링 역량</h3>
                        <p>
                            단순한 모니터링을 넘어, <strong>잠재적인 고장 리스크를 정량적으로 예측</strong>하고
                            데이터 기반의 효율적인 유지보수 의사결정을 지원하는 신뢰성 높은 AI 솔루션입니다.
                        </p>
                        <div className="equipment-benefit-tags">
                            <span className="benefit-tag">딥러닝 이상 감지</span>
                            <span className="benefit-tag">고장 사전 예측</span>
                            <span className="benefit-tag">운영 최적화</span>
                        </div>
                        <p className="equipment-final-text">
                            다양한 산업 현장에서 검증된 기술력으로 설비 가용성을 극대화하십시오.
                        </p>
                    </div>
                </div>
            </section>

            {/* Inspection Section */}
            <section id="ai-inspection" className="ai-detail-section vision-ai-section" style={{ scrollMarginTop: '100px' }}>
                <div className="container">
                    {/* Header */}
                    <div className="ai-section-header">
                        <h2>비전 AI (검사)</h2>
                        <p>딥러닝 기반 객체 탐지 및 이상 패턴 식별 솔루션</p>
                    </div>

                    {/* Intro Block */}
                    <div className="vision-intro-block">
                        <p className="intro-text">
                            우리 회사의 비전 AI 기술은 제조·설비 현장에서 발생하는 다양한 시각적 정보를 정밀하게 해석하여,
                            <strong>설비 상태를 실시간으로 인지하고 잠재적인 고장 징후를 사전에 탐지</strong>하는 데 초점을 두고 있습니다.
                        </p>
                        <p className="intro-text-sub">
                            산업용 카메라를 통해 수집된 고해상도 이미지 및 영상 데이터는 딥러닝 기반 <strong>객체 탐지(Object Detection)</strong> 및
                            <strong>이상 탐지(Anomaly Detection)</strong> 모델을 통해 분석되며, 이를 통해 설비 외관의 미세한 균열, 마모, 변형, 이물 부착과 같은 비정상 패턴을 자동으로 식별합니다.
                        </p>
                    </div>

                    {/* Tech & Image Grid 1: YOLO & Edge */}
                    <div className="vision-tech-grid reverse-mobile">
                        <div className="vision-content-col">
                            <h3 className="vision-sub-title">실시간 정밀 탐지 (YOLO & Edge)</h3>
                            <p className="vision-desc">
                                특히 <strong>One-Stage 객체 탐지 모델인 YOLO(You Only Look Once)</strong>를 활용함으로써,
                                단일 추론 과정에서 불량 위치와 유형을 동시에 인식할 수 있습니다. 이는 실시간 공정 모니터링 및 즉각적인 현장 대응이 요구되는 제조 환경에 최적화된 구조를 제공합니다.
                            </p>
                            <ul className="vision-feature-list">
                                <li>
                                    <strong>Edge Computing 아키텍처:</strong> 네트워크 지연 최소화
                                </li>
                                <li>
                                    <strong>고속·저지연 판별:</strong> 현장 설비와 직접 연동하여 즉각 대응
                                </li>
                                <li>
                                    <strong>미세 결함 식별:</strong> 육안으로 확인하기 힘든 미세 균열 및 마모 감지
                                </li>
                            </ul>
                        </div>
                        <div className="vision-image-col">
                            <div className="vision-image-wrapper">
                                <img src="/vision_ai_analysis.png" alt="YOLO Based Vision AI Analysis" className="vision-tech-img" />
                            </div>
                        </div>
                    </div>

                    {/* Tech & Image Grid 2: Predictive Maintenance Flow */}
                    <div className="vision-tech-grid">
                        <div className="vision-image-col">
                            <div className="vision-image-wrapper">
                                <img src="/vision_predictive_flow.png" alt="Vision Data Fusion Flow" className="vision-tech-img" />
                            </div>
                        </div>
                        <div className="vision-content-col">
                            <h3 className="vision-sub-title">비전 데이터 융합 예지보전</h3>
                            <p className="vision-desc">
                                비전 AI를 통해 도출된 불량 발생 위치, 빈도, 크기, 형태 등의 정보는 단순한 품질 검사에 그치지 않고,
                                <strong>시계열 데이터로 구조화되어 예지보전(Predictive Maintenance)</strong> 모델의 핵심 입력 데이터로 활용됩니다.
                            </p>
                            <p className="vision-desc">
                                설비 센서로부터 수집되는 <strong>진동, 온도, 전류 등 물리적 신호와 시각적 이상 데이터를 융합 분석</strong>함으로써,
                                설비 열화 추세를 정량적으로 모델링하고 고장 발생 가능 시점을 사전에 예측할 수 있습니다.
                            </p>
                        </div>
                    </div>

                    {/* Conclusion Box */}
                    <div className="vision-conclusion-box">
                        <h3>데이터 기반 유지보수 체계 구현</h3>
                        <p>
                            이러한 비전 기반 예지보전 기술은 기존의 사후 대응 중심 유지보수 방식에서 벗어나,
                            설비 상태를 지속적으로 학습하고 스스로 고도화되는 <strong>데이터 기반 유지보수 체계</strong>를 구현합니다.
                        </p>
                        <div className="vision-benefit-tags">
                            <span className="benefit-tag">돌발 고장 최소화</span>
                            <span className="benefit-tag">유지보수 비용 절감</span>
                            <span className="benefit-tag">설비 수명 연장</span>
                        </div>
                        <p className="vision-final-text">
                            우리 회사는 비전 AI, 시계열 분석, 머신러닝 기술을 유기적으로 결합하여, 현장 중심의 실효성 있는 AI 예지보전 솔루션을 제공하고 있습니다.
                        </p>
                    </div>
                </div>
            </section>

            {/* Operation Section */}
            <section id="ai-operation" className="ai-detail-section rl-ai-section" style={{ scrollMarginTop: '100px' }}>
                <div className="container">
                    {/* Header */}
                    <div className="ai-section-header">
                        <h2>강화학습 AI (운영)</h2>
                        <p>자율 공정 제어 및 실시간 의사결정 최적화</p>
                    </div>

                    {/* Intro Block */}
                    <div className="rl-intro-block">
                        <p className="intro-text">
                            우리의 강화학습 AI는 복잡하고 동적인 제조 프로세스 내에서 <strong>시행착오(Trial and Error)</strong>를 통해 최적의 제어 정책을 스스로 학습합니다.
                            숙련된 운영자의 노하우를 데이터화하고, 이를 능가하는 <strong>초인적 수준의 정밀 제어</strong>를 실현합니다.
                        </p>
                        <p className="intro-text-sub">
                            변수가 많은 공정 환경에서도 실시간으로 상태를 관측(State Observation)하고,
                            가장 높은 보상(Reward)을 얻을 수 있는 행동(Action)을 선택함으로써 생산 효율성을 극대화합니다.
                        </p>
                    </div>

                    {/* Tech & Image Grid 1: Autonomous Agent */}
                    <div className="rl-tech-grid reverse-mobile">
                        <div className="rl-content-col">
                            <h3 className="rl-sub-title">자율 운전 에이전트</h3>
                            <p className="rl-desc">
                                심층 강화학습(Deep Reinforcement Learning) 알고리즘인 <strong>PPO, SAC</strong> 등을 적용하여,
                                설비가 스스로 환경 변화에 적응하고 최적의 운전 파라미터를 실시간으로 조절합니다.
                            </p>
                            <ul className="vision-feature-list"> {/* Reusing list style or use rl-feature-list if defined */}
                                <li>
                                    <strong>실시간 피드백 루프:</strong> 0.1초 단위의 초고속 제어 응답
                                </li>
                                <li>
                                    <strong>다목적 최적화:</strong> 품질, 에너지, 속도 등 상충되는 목표 동시 달성
                                </li>
                                <li>
                                    <strong>Continuous Control:</strong> 연속적인 제어값의 미세 조정 가능
                                </li>
                            </ul>
                        </div>
                        <div className="rl-image-col">
                            <div className="rl-image-wrapper">
                                <img src="/rl_autonomous_agent.png" alt="Autonomous AI Agent Control" className="rl-tech-img" />
                            </div>
                        </div>
                    </div>

                    {/* Tech & Image Grid 2: Optimization Graph */}
                    <div className="rl-tech-grid">
                        <div className="rl-image-col">
                            <div className="rl-image-wrapper">
                                <img src="/rl_optimization_graph.png" alt="Process Optimization Graph" className="rl-tech-img" />
                            </div>
                        </div>
                        <div className="rl-content-col">
                            <h3 className="rl-sub-title">보상 함수 최적화 설계</h3>
                            <p className="rl-desc">
                                공정의 핵심성과지표(KPI)를 <strong>보상 함수(Reward Function)</strong>로 정교하게 설계하여,
                                AI가 단기적인 이익뿐만 아니라 장기적인 설비 수명과 생산 안정성까지 고려한 의사결정을 내리도록 유도합니다.
                            </p>
                            <p className="rl-desc">
                                시뮬레이션 환경(Digital Twin)에서의 사전 학습과 실제 환경에서의 Fine-tuning을 결합하여
                                <strong>안정적이고 안전한 AI 도입</strong>을 보장합니다.
                            </p>
                        </div>
                    </div>

                    {/* Conclusion Box */}
                    <div className="rl-conclusion-box">
                        <h3>스스로 진화하는 자율 공장</h3>
                        <p>
                            규칙 기반(Rule-based) 제어의 한계를 넘어, 데이터로부터 학습하고 스스로 진화하는
                            <strong>자율 운영 시스템(Autonomous Operation System)</strong>을 구축하십시오.
                        </p>
                        <div className="rl-benefit-tags">
                            <span className="benefit-tag">에너지 비용 절감</span>
                            <span className="benefit-tag">생산 수율 극대화</span>
                            <span className="benefit-tag">운영 변동성 감소</span>
                        </div>
                        <p className="rl-final-text">
                            명성에이앤티의 강화학습 솔루션은 제조 현장의 '알파고'가 되어드립니다.
                        </p>
                    </div>
                </div>
            </section>

            {/* Management Section */}
            <section id="ai-management" className="ai-detail-section llm-ai-section" style={{ scrollMarginTop: '100px' }}>
                <div className="container">
                    {/* Header */}
                    <div className="ai-section-header">
                        <h2>LLM (관리)</h2>
                        <p>대규모 언어 모델 기반 지식 관리 및 업무 자동화</p>
                    </div>

                    {/* Intro Block */}
                    <div className="llm-intro-block">
                        <p className="intro-text">
                            우리의 LLM 솔루션은 공장 내 축적된 방대한 운영 데이터를 <strong>자연어 처리(NLP) 기술</strong>로 분석하여,
                            모든 구성원이 직관적으로 활용할 수 있는 <strong>지능형 지식 관리 시스템</strong>을 제공합니다.
                        </p>
                        <p className="intro-text-sub">
                            복잡한 데이터 쿼리나 통계 분석 없이도, 대화형 인터페이스를 통해 필요한 정보를 즉시 조회하고,
                            AI가 생성한 <strong>자동화된 리포트와 인사이트</strong>를 통해 데이터 기반의 신속하고 정확한 의사결정을 지원합니다.
                        </p>
                    </div>

                    {/* Tech & Image Grid 1: Dashboard */}
                    <div className="llm-tech-grid reverse-mobile">
                        <div className="llm-content-col">
                            <h3 className="llm-sub-title">스마트 대시보드 & 자동 알림</h3>
                            <p className="llm-desc">
                                핵심 생산 지표(KPI), 설비 가동률, 품질 현황 등을 AI가 실시간으로 분석하여 <strong>경영진을 위한 요약 대시보드</strong>를 자동으로 생성합니다.
                            </p>
                            <ul className="llm-feature-list">
                                <li>
                                    <strong>실시간 이상 감지 알림:</strong> 문제 발생 시 즉각적인 담당자 통보
                                </li>
                                <li>
                                    <strong>자동화된 일일/주간 리포트:</strong> 업무 보고 시간 단축 및 효율화
                                </li>
                                <li>
                                    <strong>데이터 시각화:</strong> 복잡한 데이터를 직관적인 차트와 그래프로 변환
                                </li>
                            </ul>
                        </div>
                        <div className="llm-image-col">
                            <div className="llm-image-wrapper">
                                <img src="/llm_dashboard_analytics.png" alt="AI Analytics Dashboard" className="llm-tech-img" />
                            </div>
                        </div>
                    </div>

                    {/* Tech & Image Grid 2: Knowledge Graph */}
                    <div className="llm-tech-grid">
                        <div className="llm-image-col">
                            <div className="llm-image-wrapper">
                                <img src="/llm_knowledge_graph.png" alt="LLM Knowledge Graph Optimization" className="llm-tech-img" />
                            </div>
                        </div>
                        <div className="llm-content-col">
                            <h3 className="llm-sub-title">공정 최적화 인사이트 제안</h3>
                            <p className="llm-desc">
                                과거의 성공적인 운영 사례와 문제 해결 이력을 <strong>지식 그래프(Knowledge Graph)</strong> 형태로 구조화하여 학습합니다.
                                이를 바탕으로 현재 공정 문제에 대한 <strong>최적의 개선 방안과 솔루션</strong>을 AI가 선제적으로 제안합니다.
                            </p>
                            <p className="llm-desc">
                                단순한 데이터 조회를 넘어, "지난달 대비 불량률 증가 원인이 무엇인가?"와 같은 복합적인 질문에 대해
                                관련된 데이터와 인과관계를 종합 분석하여 답변을 제공합니다.
                            </p>
                        </div>
                    </div>

                    {/* Conclusion Box */}
                    <div className="llm-conclusion-box">
                        <h3>업무 자동화와 지능형 협업</h3>
                        <p>
                            반복적인 데이터 분석 업무를 자동화하고, 조직 내 암묵지를 자산화하여
                            <strong>전사적인 업무 효율성과 생산성</strong>을 획기적으로 향상시킵니다.
                        </p>
                        <div className="llm-benefit-tags">
                            <span className="benefit-tag">업무 시간 단축</span>
                            <span className="benefit-tag">데이터 자율화</span>
                            <span className="benefit-tag">인사이트 발견</span>
                        </div>
                        <p className="llm-final-text">
                            데이터가 흐르는 스마트 팩토리, 이제 대화하듯 쉽고 스마트하게 관리하십시오.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default AISection;
