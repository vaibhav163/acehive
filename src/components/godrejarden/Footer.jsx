import React from 'react';
import './Footer.css';

const Footer = ({ onContactClick }) => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Godrej Arden</h3>
            <p>
              Experience luxury living in Greater Noida with world-class amenities 
              and premium apartments designed for modern families.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="LinkedIn">💼</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#amenities">Amenities</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#location">Location</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Us</h4>
            <div className="contact-item">
              <span>📞</span>
              <p>+91 22 4618 2902</p>
            </div>
            <div className="contact-item">
              <span>✉️</span>
              <p>info@godrejarden.com</p>
            </div>
            <div className="contact-item">
              <span>📍</span>
              <p>Sigma III, Greater Noida, Uttar Pradesh 201315</p>
            </div>
          </div>

          <div className="footer-section">
            <h4>About Developer</h4>
            <p>
              Godrej Properties was founded in 1897 and is one of India's leading 
              real estate developers with a legacy of 125+ years.
            </p>
            <button className="btn btn-primary" onClick={onContactClick}>
              Schedule a Visit
            </button>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <p>
              <strong>RERA Registration:</strong> Registered under Government of India RERA Act 2016
            </p>
            <p>
              <strong>Authorised Advertiser:</strong> Home Bazaar Services Pvt Ltd, 
              Registration No UPRERAAGT22169
            </p>
          </div>

          <div className="footer-disclaimer">
            <p>
              <strong>Disclaimer:</strong> We are an authorised marketing partner for this project. 
              Content is for information purposes only. Prices are subject to change without prior notice.
            </p>
          </div>

          <div className="footer-copyright">
            <p>&copy; 2026 Godrej Arden. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Terms & Conditions</a>
              <span>|</span>
              <a href="#">Privacy Policy</a>
              <span>|</span>
              <a href="#">Cookies Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
