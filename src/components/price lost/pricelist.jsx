import React, { useState } from 'react';
import './AceHivePriceList.css';

const AceHivePriceList = () => {
  const [selectedType, setSelectedType] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const propertyTypes = [
    {
      id: 1,
      type: 'Retail Shops',
      size: '700* SQFT',
      icon: '🏪',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      features: ['Prime Location', 'High Footfall', 'Ground Floor'],
      bgColor: '#667eea'
    },
    {
      id: 2,
      type: 'Restaurant',
      size: '700* SQFT',
      icon: '🍽️',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      features: ['Open Layout', 'Kitchen Setup', 'Premium View'],
      bgColor: '#f5576c'
    },
    {
      id: 3,
      type: 'Studio Apartments',
      size: '770* SQFT',
      icon: '🏢',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      features: ['Modern Design', 'Smart Home', 'Business Ready'],
      bgColor: '#00f2fe'
    }
  ];

  const handlePriceRequest = (type) => {
    setSelectedType(type);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedType(null);
  };

  return (
    <div className="price-list-container">
      {/* Header Section */}
      <div className="header-section">
        <h1 className="brand-title">ACE HIVE</h1>
        <div className="title-divider">
          <span className="divider-line"></span>
          <h2 className="section-title">Price List</h2>
          <span className="divider-line"></span>
        </div>
        <p className="header-subtitle">Choose Your Perfect Space</p>
      </div>

      {/* Property Cards Grid */}
      <div className="property-grid">
        {propertyTypes.map((property) => (
          <div 
            className="property-card" 
            key={property.id}
            style={{ '--card-gradient': property.gradient }}
          >
            {/* Card Header with Icon */}
            <div className="card-header" style={{ background: property.gradient }}>
              <div className="property-icon">{property.icon}</div>
              <div className="ribbon">Premium</div>
            </div>

            {/* Card Content */}
            <div className="card-content">
              <h3 className="property-type">Type: {property.type}</h3>
              
              <div className="size-info">
                <span className="size-label">Size</span>
                <span className="size-value">{property.size}</span>
              </div>

              {/* Features List */}
              <div className="features-list">
                {property.features.map((feature, index) => (
                  <div className="feature-item" key={index}>
                    <span className="feature-check">✓</span>
                    <span className="feature-text">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Price Button */}
              <button 
                className="price-button"
                style={{ background: property.gradient }}
                onClick={() => handlePriceRequest(property)}
              >
                <span className="button-text">Price On Request</span>
                <span className="button-icon">→</span>
              </button>
            </div>

            {/* Decorative Elements */}
            <div className="card-accent" style={{ background: property.gradient }}></div>
          </div>
        ))}
      </div>

      {/* Additional Information */}
      <div className="info-section">
        <div className="info-cards">
          <div className="info-card">
            <div className="info-icon">💰</div>
            <h4>Flexible Payment</h4>
            <p>50:25:25 payment plan available</p>
          </div>
          <div className="info-card">
            <div className="info-icon">🏦</div>
            <h4>Loan Assistance</h4>
            <p>Up to 70% financing support</p>
          </div>
          <div className="info-card">
            <div className="info-icon">📈</div>
            <h4>High ROI</h4>
            <p>Expected returns 5 Lakh+</p>
          </div>
        </div>
      </div>

      {/* Modal for Price Request */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-header" style={{ background: selectedType?.gradient }}>
              <div className="modal-icon">{selectedType?.icon}</div>
              <h3>{selectedType?.type}</h3>
            </div>
            <div className="modal-body">
              <h4>Request Price Information</h4>
              <form className="price-request-form">
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Email Address" required />
                <input type="tel" placeholder="Phone Number" required />
                <textarea placeholder="Additional Requirements" rows="3"></textarea>
                <button 
                  type="submit" 
                  className="submit-button"
                  style={{ background: selectedType?.gradient }}
                >
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Footer Note */}
      <div className="footer-note">
        <p>* Sizes are approximate and subject to final measurement</p>
        <p>Prices and availability subject to change without notice</p>
      </div>
    </div>
  );
};

export default AceHivePriceList;