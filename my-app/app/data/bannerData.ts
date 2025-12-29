export interface BannerContent {
    id: string;
    imageSrc: string;
    ko: {
        title: string;
        description: string;
        btn: string;
        link: string;
    };
    en: {
        title: string;
        description: string;
        btn: string;
        link: string;
    };
}

export const banners: BannerContent[] = [
    {
        id: 'AI',
        imageSrc: '/AI.png',
        ko: {
            title: '인공지능 솔루션',
            description: '명성에이엔티의 AI 기술로 스마트 제조의 미래를 선도합니다.',
            btn: 'AI 솔루션 보기',
            link: '/products?tab=sogini-ai#predictive-ai'
        },
        en: {
            title: 'Artificial Intelligence Solutions',
            description: 'Lead the future of smart manufacturing with Myungsung E&T\'s AI technology.',
            btn: 'View AI Solutions',
            link: '/products?tab=sogini-ai#predictive-ai'
        }
    },
    {
        id: 'AI2',
        imageSrc: '/hero-bg.png',
        ko: {
            title: 'AI 고도화 솔루션',
            description: '차세대 인공지능 기술로 생산성과 품질을 한 단계 더 높입니다.',
            btn: 'AI 기술 알아보기',
            link: '/products?tab=sogini-ai#predictive-ai'
        },
        en: {
            title: 'Advanced AI Solutions',
            description: 'Elevate productivity and quality to the next level with next-generation AI technology.',
            btn: 'Explore AI Technology',
            link: '/products?tab=sogini-ai#predictive-ai'
        }
    },
    {
        id: 'predictive',
        imageSrc: '/predicted.png',
        ko: {
            title: 'AI 예지보전',
            description: '설비 고장을 사전에 예측하여 가동 중단 없는 최적의 제조 환경을 제공합니다.',
            btn: '예지보전 솔루션',
            link: '/products?tab=sogini-ai#predictive-ai'
        },
        en: {
            title: 'AI Predictive Maintenance',
            description: 'Predict equipment failures in advance to provide an optimal manufacturing environment with zero downtime.',
            btn: 'Predictive Maintenance',
            link: '/products?tab=sogini-ai#predictive-ai'
        }
    },
    {
        id: 'robot',
        imageSrc: '/banner-bg-2.png',
        ko: {
            title: 'AI 지능형 시스템',
            description: '인공지능이 스스로 학습하여 설비의 상태를 진단하고 고장 시점을 정확하게 예측합니다.',
            btn: 'AI 솔루션 보기',
            link: '/products?tab=sogini-ai#predictive-ai'
        },
        en: {
            title: 'Intelligent Autonomous Mobile Robots',
            description: 'Increase on-site efficiency with AMR solutions that realize smart logistics.',
            btn: 'View Robot Solutions',
            link: '/products?tab=sogini-ai#predictive-ai'
        }
    },
    {
        id: 'sensor',
        imageSrc: '/sensor.png',
        ko: {
            title: '스마트 센서 시스템',
            description: '실시간 데이터 수집과 분석으로 설비 상태를 정확하게 모니터링합니다.',
            btn: '센서 기술 보기',
            link: '/products?tab=predictive#hw-section'
        },
        en: {
            title: 'Smart Sensor System',
            description: 'Accurately monitor equipment status with real-time data collection and analysis.',
            btn: 'View Sensor Technology',
            link: '/products?tab=predictive#hw-section'
        }
    },
    {
        id: 'sensor2',
        imageSrc: '/equipment-maintenance.png',
        ko: {
            title: '센서 플랫폼',
            description: '다양한 센서 데이터를 통합하여 스마트 팩토리의 핵심 인프라를 구축합니다.',
            btn: '플랫폼 알아보기',
            link: '/products?tab=predictive#hw-section'
        },
        en: {
            title: 'Integrated Sensor Platform',
            description: 'Build the core infrastructure of smart factories by integrating various sensor data.',
            btn: 'Explore Platform',
            link: '/products?tab=predictive#hw-section'
        }
    },
    {
        id: 'soginiview',
        imageSrc: '/soginiviewMain.png',
        ko: {
            title: '소지니뷰 모니터링',
            description: '실시간 생산 현황을 한눈에 파악하고 효율적으로 관리합니다.',
            btn: '소지니뷰 보기',
            link: '/products?tab=sogini-ai#sogini-view'
        },
        en: {
            title: 'SoginiView Monitoring',
            description: 'View real-time production status at a glance and manage efficiently.',
            btn: 'View SoginiView',
            link: '/products?tab=sogini-ai#sogini-view'
        }
    },
    {
        id: 'soginiview2',
        imageSrc: '/soginiview.png',
        ko: {
            title: '소지니뷰 분석 플랫폼',
            description: '고도화된 데이터 분석으로 생산성 향상을 위한 인사이트를 제공합니다.',
            btn: '분석 기능 확인',
            link: '/products?tab=sogini-ai#sogini-view'
        },
        en: {
            title: 'SoginiView Analytics Platform',
            description: 'Provide insights for productivity improvement through advanced data analysis.',
            btn: 'Check Analytics',
            link: '/products?tab=sogini-ai#sogini-view'
        }
    },
    {
        id: 'vision',
        imageSrc: '/banner-bg.png',
        ko: {
            title: 'AI 비전 검사',
            description: '딥러닝 기반 비전 기술로 미세한 결함까지 완벽하게 감지합니다.',
            btn: '비전 시스템 보기',
            link: '/products'
        },
        en: {
            title: 'AI Vision Inspection',
            description: 'Perfectly detect even minute defects with deep learning-based vision technology.',
            btn: 'View Vision System',
            link: '/products'
        }
    },
    {
        id: 'vision2',
        imageSrc: '/vision.png',
        ko: {
            title: '고급 비전 솔루션',
            description: '3D 비전과 고해상도 이미징으로 품질 검사의 정확도를 극대화합니다.',
            btn: '고급 비전 기술',
            link: '/products'
        },
        en: {
            title: 'Advanced Vision Solutions',
            description: 'Maximize quality inspection accuracy with 3D vision and high-resolution imaging.',
            btn: 'Advanced Vision Tech',
            link: '/products'
        }
    },
    {
        id: 'plant',
        imageSrc: '/plant.png',
        ko: {
            title: '스마트 플랜트 관리',
            description: '통합 설비 관리 시스템으로 공장 운영의 효율성을 극대화합니다.',
            btn: '플랜트 솔루션',
            link: '/products'
        },
        en: {
            title: 'Smart Plant Management',
            description: 'Maximize factory operation efficiency with integrated facility management system.',
            btn: 'Plant Solutions',
            link: '/products'
        }
    },
    {
        id: 'plant2',
        imageSrc: '/banner-bg-2.png',
        ko: {
            title: '디지털 트윈 플랜트',
            description: '가상 공간에서의 정밀한 시뮬레이션으로 제조 공정을 최적화합니다.',
            btn: '디지털 트윈 보기',
            link: '/products'
        },
        en: {
            title: 'Digital Twin Plant',
            description: 'Optimize manufacturing processes with precise simulation in virtual space.',
            btn: 'View Digital Twin',
            link: '/products'
        }
    }
];
