import React from 'react';
import './Hero.css';
import Backgroundimage from './img1background.webp';;

const Hero = ({ onContactClick }) => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay" style={{ backgroundImage: `url(${Backgroundimage})` }}></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">Booking Open - Limited Time Only</div>
          <h1>Godrej Arden</h1>
          <p className="hero-subtitle">Sigma 3, Greater Noida</p>
          <p className="hero-tagline">by Godrej Properties</p>
          
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">🏢</span>
              <div>
                <strong>9.58 Acres</strong>
                <p>Land Parcel</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🏗️</span>
              <div>
                <strong>35 Floors</strong>
                <p>High-Rise Towers</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-icon">⭐</span>
              <div>
                <strong>4.8 Stars</strong>
                <p>37 Reviews</p>
              </div>
            </div>
          </div>

          <div className="hero-cta">
            <h2>Luxurious 2, 3 & 4 BHK</h2>
            <p className="price">Starts at ₹2.30 Cr Onwards</p>
            <div className="cta-buttons">
              <button className="btn btn-primary" onClick={onContactClick}>
                Download Brochure
              </button>
              <button className="btn btn-outline" onClick={onContactClick}>
                Schedule Visit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
