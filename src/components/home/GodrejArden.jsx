import React, { useState } from 'react';
import './GodrejArden.css';

const GodrejArden = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="landing-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">GODREJ ARDEN</div>
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home">Home</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#amenities">Amenities</a></li>
          <li><a href="#location">Location</a></li>
          <li className="nav-cta"><a href="#contact">Enquire Now</a></li>
        </ul>
        <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero" id="home">
        <div className="hero-content">
          <span className="badge">Luxury Living in Greater Noida</span>
          <h1>Godrej Arden Sigma 3</h1>
          <p>Experience low-density luxury with 2, 3 & 4 BHK forest-themed homes starting at ₹2.30 Cr*.</p>
          <div className="hero-btns">
            <button className="btn-primary">Download Brochure</button>
            <button className="btn-secondary">Check Availability</button>
          </div>
        </div>
      </header>

      {/* Stats/Quick Info */}
      <section className="stats-bar">
        <div className="stat-item">
          <h3>9.58</h3>
          <p>Acres Land</p>
        </div>
        <div className="stat-item">
          <h3>35</h3>
          <p>Floors</p>
        </div>
        <div className="stat-item">
          <h3>90</h3>
          <p>Families/Acre</p>
        </div>
      </section>

      {/* Pricing Table Section */}
      <section className="pricing-section" id="pricing">
        <h2 className="section-title">Pricing & Configurations</h2>
        <div className="pricing-grid">
          {[
            { type: '2 BHK Luxury', area: '1375 Sq.Ft.', price: '2.30 Cr*' },
            { type: '3 BHK Premium', area: '1850 Sq.Ft.', price: '3.00 Cr*' },
            { type: '4 BHK Ultra', area: '2700 Sq.Ft.', price: '4.40 Cr*' }
          ].map((item, index) => (
            <div className="price-card" key={index}>
              <h3>{item.type}</h3>
              <p className="area">{item.area}</p>
              <p className="price">Starting {item.price}</p>
              <button className="btn-outline">View Details</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GodrejArden;