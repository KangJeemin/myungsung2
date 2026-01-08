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
            link: '/products?tab=ai#ai-tech-section'
        },
        en: {
            title: 'Artificial Intelligence Solutions',
            description: 'Lead the future of smart manufacturing with Myungsung E&T\'s AI technology.',
            btn: 'View AI Solutions',
            link: '/products?tab=ai#ai-tech-section'
        }
    },

    {
        id: 'predictive',
        imageSrc: '/soginiviewMain.png',
        ko: {
            title: '예지보전',
            description: '설비 고장을 사전에 예측하여 가동 중단 없는 최적의 제조 환경을 제공합니다.',
            btn: '예지보전 솔루션',
            link: '/products?tab=sogini-ai#sogini-view'
        },
        en: {
            title: 'AI Predictive Maintenance',
            description: 'Predict equipment failures in advance to provide an optimal manufacturing environment with zero downtime.',
            btn: 'Predictive Maintenance',
            link: '/products?tab=sogini-ai#sogini-view'
        }
    },

    {
        id: 'sensor',
        imageSrc: '/sensor.png',
        ko: {
            title: '스마트 센서',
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
        id: 'vision',
        imageSrc: '/banner-bg.png',
        ko: {
            title: '비전 검사',
            description: '딥러닝 기반 비전 기술로 미세한 결함까지 완벽하게 감지합니다.',
            btn: '비전 시스템 보기',
            link: '/products?tab=vision#machine-vision'
        },
        en: {
            title: 'AI Vision Inspection',
            description: 'Perfectly detect even minute defects with deep learning-based vision technology.',
            btn: 'View Vision System',
            link: '/products?tab=vision#machine-vision'
        }
    },

    {
        id: 'plant',
        imageSrc: '/plant.png',
        ko: {
            title: '전기/자동제어 솔루션',
            description: '통합 설비 관리 시스템으로 공장 운영의 효율성을 극대화합니다.',
            btn: '플랜트 솔루션',
            link: '/products?tab=electric#electric-control-section'
        },
        en: {
            title: 'Smart Plant Management',
            description: 'Maximize factory operation efficiency with integrated facility management system.',
            btn: 'Plant Solutions',
            link: '/products?tab=electric#electric-control-section'
        }
    },
];
