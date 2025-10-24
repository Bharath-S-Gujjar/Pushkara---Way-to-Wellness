


import React from "react";

const doctorPhone = "+91 86183 90039"; // Replace with doctor's actual number if needed

const Header = () => (
  <header className="header-bar">
    <div className="header-content">
      <div className="header-left">
        <h1 className="header-title">Pushkara - Way to Wellness</h1>
        {/* <div className="header-subtitle">
          Doctor-Curated Wellness Travel &amp; Experience in India
        </div>
        <a
          href="http://localhost:5173/tel+917022441738#float"
          className="header-link"
        >
          Learn More
        </a> */}
      </div>
      <nav className="header-nav">
        <ul>
          <li>
            <a href="#home" className="header-nav-link">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="header-nav-link">
              About
            </a>
          </li>
          <li>
            <a href="#destinations" className="header-nav-link">
              Destinations
            </a>
          </li>
          <li>
            <a href="#contact" className="header-nav-link">
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <div className="header-right">
        <div className="header-call">
          Call us:&nbsp;
          <a
            href={`tel:${doctorPhone.replace(/[^+\d]/g, "")}`}
            className="header-call-link"
          >
            {doctorPhone}
          </a>
        </div>
        <button
          className="consult-button"
          onClick={() => {
            const el = document.getElementById("contact");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Click for Consultation
        </button>
        
      </div>
    </div>
  </header>
);

export default Header;
