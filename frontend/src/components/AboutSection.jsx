

import React from 'react';
import doctorImg from '../assets/doctor.png'; // Adjust path if necessary

function AboutSection() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Know Us</h2>
        <div className="about-content-flex">
          <div className="about-info-text">
            <h3>Dr. Dhanush D Jain<br />BAMS, MD (Ayu)</h3>
            <p>
              <br />
              <strong>Dr. Dhanush D Jain</strong>  holds a Bachelor’s degree in Ayurvedic Medicine and Surgery (BAMS) and a postgraduate degree (MD) in Ayurveda. He also has additional certifications in Panchakarma, Keraliya Karma, hospital administration, and diet (Pathya) counselling.<br /><br />
              He is a highly competent and compassionate Ayurveda physician, known for his patient-centered and practical approach to healing. With deep expertise in Panchakarma therapies and general medicine, he combines classical Ayurvedic knowledge with modern wellness practices to address the root cause of disease and promote lasting recovery.
            </p>
          </div>
          <div className="about-image">
            <img
              src={doctorImg}
              alt="Dr. Dhanush D Jain"
              className="about-img-animate"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
