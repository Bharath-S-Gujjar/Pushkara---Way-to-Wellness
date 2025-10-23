import React from 'react';
import yogaImg from '../assets/yoga.jpg';

function YogaWellnessSection() {
  return (
    <section id="yoga" className="yoga-section">
      <div className="container">
        <h2 className="section-title">Yoga and Wellness Packages</h2>
        <div className="yoga-content">
          <img src={yogaImg} alt="Yoga" className="yoga-image" />
          <div className="yoga-text">
            <p>
              Experience traditional and modern yoga practices designed to rejuvenate your mind, body, and soul.
              Our certified instructors guide you through therapeutic sessions suited for all levels.
            </p>
            <ul className="yoga-benefits">
              <li>Personalized regimens tailored to your health goals.</li>
              <li>Combination of Yoga, Pranayama, and Meditation.</li>
              <li>Detox and stress management through holistic approaches.</li>
              <li>Sessions available in Rishikesh's serene environment or your chosen location.</li>
            </ul>
            <a href="#contact" className="btn-primary">Inquire Now</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default YogaWellnessSection;
