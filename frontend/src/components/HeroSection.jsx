import React from 'react';
import heroBg from '../assets/hero-bg.jpg';

function HeroSection() {
  return (
    <section id="home" className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      {/* <div className="hero-content">
        <h1 className="hero-title">
          Pushkara - Way to Wellness<br />
        </h1>
        <h4 className="hero-subtitle">
          Doctor-Curated Wellness Travel & Experience in India
        </h4>
        <a href="#float" className="cta-button">Learn More</a>
      </div> */}
    </section>
  );
}

export default HeroSection;
