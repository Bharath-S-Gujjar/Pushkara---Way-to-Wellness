import React from "react";

const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <div className="footer-brand">
        <h2>Pushkara</h2>
        <p>Explore. Discover. Experience India.</p>
      </div>
      <ul className="footer-nav">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#destinations">Destinations</a></li>
        <li><a href="#contact">Consult</a></li>
      </ul>
      <div className="footer-contact">
        <h2>Contact Us</h2>
        <a href="tel:+918618390039" aria-label="Phone">
          +91 8618390039
        </a>
        <a href="mailto:pushkarwellness@gmail.com" aria-label="Email">
          pushkarwellness@gmail.com
        </a>
      </div>
    </div>
    <div className="footer-bottom">
      &copy; {new Date().getFullYear()} Pushkara. All rights reserved.
    </div>
  </footer>
);

export default Footer;
