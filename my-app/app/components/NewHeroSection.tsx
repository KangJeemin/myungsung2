'use client';

import React from 'react';
import Link from 'next/link';
import '../css/Hero.css';

const NewHeroSection = () => {
    return (
        <section className="hero-container">
            <div className="hero-background" />
            <div className="hero-overlay" />
            <div className="hero-content">
                <h1 className="hero-title">
                    Innovating the Future<br />of Industrial Automation
                </h1>
                <p className="hero-description">
                    We provide cutting-edge AI solutions and smart factory integration to transform your manufacturing process and drive efficiency.
                </p>
                <Link href="/products" className="hero-button">
                    Learn More
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </section>
    );
};

export default NewHeroSection;
