import React, { useState, useEffect } from 'react';
import './hero-style.css';
import Image1 from './2.webp';
import Image2 from './4.webp';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [Image1, Image2];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted');
  };

  return (
    <section className="hero-section">
      {/* Background Image Slider */}
      <div className="slider-container">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide})` }}
          />
        ))}
      </div>

      {/* Overlay */}
      <div className="overlay" />

      {/* Content Container */}
      <div className="content-container">
        {/* Left Content */}
        <div className="left-content">
          <h1 className="main-title">ACE HIVE</h1>
          <p className="subtitle">Sector 22A, Yamuna Expressway</p>

          <div className="highlight-box">PRE LAUNCH</div>

          <div className="info-box">
            BUSINESS SUITES SIZE: 770 SQFT
          </div>

          <div className="price-box">
            STARTING PRICE-₹ 92.36 LAKH*
          </div>

          {/* Features List */}
          <div className="features-list">
            <div className="feature-item">
              <span className="diamond">◆</span>
              <span>Pre-Leased with Sarovar Portico Hotel</span>
            </div>
            <div className="feature-item">
              <span className="diamond">◆</span>
              <span>Fully Furnished Studio Apartment</span>
            </div>
            <div className="feature-item">
              <span className="diamond">◆</span>
              <span>Payment Plan (50:25:25)</span>
            </div>
          </div>
        </div>

        {/* Right Content - Contact Form */}
        <div className="form-container">
          <div className="form-header">
            <p className="rera-text">UP Rera No.</p>
            <p className="rera-number">UPRERAPRJ939595/03/2025</p>
            <h2 className="form-title">Send Us a Message</h2>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <input
              type="text"
              placeholder="Name*"
              className="form-input"
              required
            />
            <input
              type="tel"
              placeholder="Mobile No*"
              className="form-input"
              required
            />
            <input
              type="email"
              placeholder="E-Mail Address*"
              className="form-input"
              required
            />

            <div className="consent-checkbox">
              <input type="checkbox" id="consent" required />
              <label htmlFor="consent">
                I give my consent for the privacy policy to apply to the processing 
                of the provided data. I give authority to the website owner and its 
                representatives permission to contact me via phone, text, email, or 
                whatsapp with its offers and products.
              </label>
            </div>

            <button type="submit" className="submit-button">
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Slider Navigation Dots */}
      <div className="slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </section>
  );
}