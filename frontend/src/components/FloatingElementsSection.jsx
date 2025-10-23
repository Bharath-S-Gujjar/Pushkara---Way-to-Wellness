import React from 'react';

function FloatingElementsSection() {
  return (
    <section id="float" className="floating-elements-section">
      <div className="container">
        <h2 className="floating-section-title">Your Journey to Wellness Begins Here</h2>
        <p className="floating-subtext">
          Authentic Ayurveda. Serene Retreats. Doctor-Curated Healing Journeys Across India.
        </p>
        <div className="floating-buttons">
          <a href="#services" className="floating-cta primary">Explore Retreats</a>
          <a href="#contact" className="floating-cta secondary">Book Your Consultation</a>
        </div>
        <div className="floating-elements">
          <div className="element element-1">
            <i className="fas fa-leaf"></i>
          </div>
          <div className="element element-2">
            <i className="fas fa-seedling"></i>
          </div>
          <div className="element element-3">
            <i className="fas fa-spa"></i>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FloatingElementsSection;
