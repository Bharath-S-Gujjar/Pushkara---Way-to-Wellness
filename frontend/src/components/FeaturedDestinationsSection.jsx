import React from 'react';
import keralaImg from '../assets/kerala.jpg';
import goaImg from '../assets/goa.jpg';
import rishikeshImg from '../assets/rishikesh.jpg';
import karnatakaImg from '../assets/karnataka.jpg';

function FeaturedDestinationsSection() {
  return (
    <section id="destinations" className="destinations">
      <div className="container">
        <h2 className="section-title">Featured Destinations</h2>
        <div className="destinations-grid">
          
          {/* Kerala */}
          <div className="destination-card">
            <div className="destination-image">
              <img src={keralaImg} alt="Kerala Backwaters" className="destination-img"/>
              <div className="destination-overlay">
                <h3>Kerala</h3>
                <p>Ayurveda’s heartland with serene backwaters</p>
              </div>
            </div>
            <div className="destination-content">
              <h3>Kerala</h3>
              <p className="destination-description">Ayurveda’s heartland with serene backwaters</p>
              <div className="package-details">
                <div className="package-info">
                  <span className="duration">7-14 Days</span>
                  <span className="price">From ₹25,000</span>
                </div>
                <ul className="inclusions">
                  <li>Traditional Panchakarma treatments</li>
                  <li>Backwater houseboat stay</li>
                  <li>Organic Ayurvedic meals</li>
                  <li>Doctor consultation</li>
                </ul>
                <button className="enquire-btn">Enquire Now</button>
              </div>
            </div>
          </div>

          {/* Goa */}
          <div className="destination-card">
            <div className="destination-image">
              <img src={goaImg} alt="Goa Beach" className="destination-img"/>
              <div className="destination-overlay">
                <h3>Goa</h3>
                <p>Wellness meets beach vibes</p>
              </div>
            </div>
            <div className="destination-content">
              <h3>Goa</h3>
              <p className="destination-description">Wellness meets beach vibes</p>
              <div className="package-details">
                <div className="package-info">
                  <span className="duration">3-7 Days</span>
                  <span className="price">From ₹15,000</span>
                </div>
                <ul className="inclusions">
                  <li>Beachfront wellness resort</li>
                  <li>Yoga sessions by the sea</li>
                  <li>Fresh seafood cuisine</li>
                  <li>Meditation workshops</li>
                </ul>
                <button className="enquire-btn">Enquire Now</button>
              </div>
            </div>
          </div>

          {/* Rishikesh */}
          <div className="destination-card">
            <div className="destination-image">
              <img src={rishikeshImg} alt="Rishikesh Ganges" className="destination-img"/>
              <div className="destination-overlay">
                <h3>Rishikesh</h3>
                <p>Yoga capital of the world</p>
              </div>
            </div>
            <div className="destination-content">
              <h3>Rishikesh</h3>
              <p className="destination-description">Yoga capital of the world</p>
              <div className="package-details">
                <div className="package-info">
                  <span className="duration">5-21 Days</span>
                  <span className="price">From ₹8,000</span>
                </div>
                <ul className="inclusions">
                  <li>Daily yoga & meditation</li>
                  <li>Ganga Aarti ceremony</li>
                  <li>Ashram accommodation</li>
                  <li>Spiritual guidance</li>
                </ul>
                <button className="enquire-btn">Enquire Now</button>
              </div>
            </div>
          </div>

          {/* Karnataka */}
          <div className="destination-card">
            <div className="destination-image">
              <img src={karnatakaImg} alt="Karnataka Coffee Estates" className="destination-img"/>
              <div className="destination-overlay">
                <h3>Karnataka</h3>
                <p>Lush coffee estates with wellness stays</p>
              </div>
            </div>
            <div className="destination-content">
              <h3>Karnataka</h3>
              <p className="destination-description">Lush coffee estates with wellness stays</p>
              <div className="package-details">
                <div className="package-info">
                  <span className="duration">4-10 Days</span>
                  <span className="price">From ₹18,000</span>
                </div>
                <ul className="inclusions">
                  <li>Plantation resort stay</li>
                  <li>Coffee plantation tours</li>
                  <li>Nature walks & bird watching</li>
                  <li>Organic farm-to-table meals</li>
                </ul>
                <button className="enquire-btn">Enquire Now</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default FeaturedDestinationsSection;
