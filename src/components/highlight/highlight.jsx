import React, { useState } from 'react';
import './AceHive.css';

const AceHive = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const highlights = [
    { icon: '🏢', title: 'Total Area', description: '5 acre part of 100 Acre township' },
    { icon: '🏪', title: 'Showrooms', description: 'GF & 1st Floor - Prime retail space' },
    { icon: '🍽️', title: 'Restaurants', description: '2nd & 3rd Floor - F&B destinations' },
    { icon: '⚙️', title: 'Service Floor', description: '4th floor - Dedicated amenities' },
    { icon: '🏢', title: 'Business Suites', description: '5th to 15th floor - Studio Apartments' },
    { icon: '🎯', title: 'Club House', description: '16th floor - Premium amenities' },
    { icon: '🏊', title: 'Infinity Pool', description: '17th floor - Rooftop lounge' },
    { icon: '🚗', title: 'Parking', description: 'Basement & Ground Level availability' },
  ];

  const investmentDetails = [
    { label: 'Expected ROI', value: '5 Lakh+*', highlight: true },
    { label: 'Loan Available', value: 'Up to 70%', highlight: false },
    { label: 'Payment Plan', value: '50:25:25', highlight: false },
    { label: 'Property Type', value: 'Commercial + Residential', highlight: false },
  ];

  return (
    <div className="ace-hive-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="main-title">ACE HIVE</h1>
          <p className="subtitle">Where Business Meets Luxury Living</p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">100</span>
              <span className="stat-label">Acre Township</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">17</span>
              <span className="stat-label">Floors</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">5L+</span>
              <span className="stat-label">EOI</span>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className="nav-tabs">
        <button 
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`tab ${activeTab === 'features' ? 'active' : ''}`}
          onClick={() => setActiveTab('features')}
        >
          Features
        </button>
        <button 
          className={`tab ${activeTab === 'investment' ? 'active' : ''}`}
          onClick={() => setActiveTab('investment')}
        >
          Investment
        </button>
      </div>

      {/* Content Sections */}
      <div className="content-container">
        {activeTab === 'overview' && (
          <section className="overview-section">
            <div className="section-header">
              <h2>Project Overview</h2>
              <div className="divider"></div>
            </div>
            <div className="overview-grid">
              <div className="overview-card">
                <h3>Strategic Location</h3>
                <p>Positioned within a sprawling 100-acre township, ACE HIVE occupies a premium 5-acre plot designed for maximum connectivity and visibility.</p>
              </div>
              <div className="overview-card">
                <h3>Mixed-Use Development</h3>
                <p>A perfect blend of commercial showrooms, restaurants, and residential business suites offering unparalleled versatility.</p>
              </div>
              <div className="overview-card">
                <h3>Premium Amenities</h3>
                <p>World-class facilities including rooftop infinity pool, club house, and dedicated service floors for ultimate convenience.</p>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'features' && (
          <section className="features-section">
            <div className="section-header">
              <h2>Key Highlights</h2>
              <div className="divider"></div>
            </div>
            <div className="features-grid">
              {highlights.map((item, index) => (
                <div className="feature-card" key={index}>
                  <div className="feature-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'investment' && (
          <section className="investment-section">
            <div className="section-header">
              <h2>Investment Opportunity</h2>
              <div className="divider"></div>
            </div>
            <div className="investment-grid">
              {investmentDetails.map((item, index) => (
                <div className={`investment-card ${item.highlight ? 'highlighted' : ''}`} key={index}>
                  <span className="investment-label">{item.label}</span>
                  <span className="investment-value">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="cta-section">
              <h3>Ready to Invest in Your Future?</h3>
              <p>Book your business suite today with flexible payment options and attractive financing.</p>
              <button className="cta-button">Schedule a Site Visit</button>
              <button className="cta-button-secondary">Download Brochure</button>
            </div>
          </section>
        )}
      </div>

      {/* Floor Plan Section */}
      <section className="floor-plan-section">
        <div className="section-header">
          <h2>Floor Distribution</h2>
          <div className="divider"></div>
        </div>
        <div className="floor-plan">
          <div className="floor-item">
            <span className="floor-number">GF - 1st</span>
            <span className="floor-use">Showrooms</span>
          </div>
          <div className="floor-item">
            <span className="floor-number">2nd - 3rd</span>
            <span className="floor-use">Restaurants</span>
          </div>
          <div className="floor-item">
            <span className="floor-number">4th</span>
            <span className="floor-use">Service Floor</span>
          </div>
          <div className="floor-item highlight">
            <span className="floor-number">5th - 15th</span>
            <span className="floor-use">Business Suites</span>
          </div>
          <div className="floor-item">
            <span className="floor-number">16th</span>
            <span className="floor-use">Club House</span>
          </div>
          <div className="floor-item">
            <span className="floor-number">17th</span>
            <span className="floor-use">Infinity Pool & Lounge</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ACE HIVE</h3>
            <p>A landmark development redefining modern living and business spaces.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>About Project</li>
              <li>Floor Plans</li>
              <li>Amenities</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Get in Touch</h4>
            <p>For more information and site visits</p>
            <button className="footer-cta">Contact Sales Team</button>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 ACE HIVE. All rights reserved. | *T&C Apply</p>
        </div>
      </footer>
    </div>
  );
};

export default AceHive;