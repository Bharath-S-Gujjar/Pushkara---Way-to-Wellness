import React from 'react';

function WhyChooseUsSection() {
  return (
    <section id="target" className="target">
      <div className="container">
        <h2 className="section-title">Why Choose Us</h2>
        <div className="concepts-grid">
          <div className="concept-card">
            <div className="concept-icon">
              <i className="fas fa-users"></i>
            </div>
            <p>
              <strong>Doctor-Curated:</strong> Every retreat is medically reviewed for authenticity and safety.<br />
              <strong>Authentic Experiences:</strong> Partnering only with certified, reputed centres.<br />
              <strong>End-to-End Support:</strong> From planning to follow-up after your wellness journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
