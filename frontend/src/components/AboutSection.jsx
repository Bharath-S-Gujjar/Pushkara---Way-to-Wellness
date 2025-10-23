import React from 'react';

function AboutSection() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Know Us</h2>
        <div className="concepts-grid">
          <div className="concept-card">
            <div className="concept-icon">
              <i className="fas fa-heart"></i>
            </div>
            <p>
              Pushkara is not just a travel service, it's a personalised gateway to holistic well-being.<br/>
              Founded by Dr. Dhanush D Jain, a doctor-turned-wellness curator, Pushkara connects you to handpicked Ayurveda retreats, yoga sanctuaries, and detox programs that deliver genuine healing and transformation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
