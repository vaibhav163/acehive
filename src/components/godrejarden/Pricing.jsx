import React from 'react';
import './Pricing.css';

const Pricing = ({ onContactClick }) => {
  const pricingData = [
    {
      type: '2 BHK',
      area: '1375 Sq Ft',
      areaType: 'Carpet Area',
      price: '₹2.30 Cr',
      priceNote: 'Onwards',
      features: ['Spacious Layout', 'Premium Finishes', 'Modern Kitchen', 'Ample Storage']
    },
    {
      type: '3 BHK',
      area: '1850 - 2450 Sq Ft',
      areaType: 'Carpet Area',
      price: '₹3 - 4 Cr',
      priceNote: 'Onwards',
      features: ['Large Living Spaces', 'Balconies', 'Premium Bathroom Fittings', 'Servant Room'],
      featured: true
    },
    {
      type: '4 BHK',
      area: '2700 Sq Ft',
      areaType: 'Carpet Area',
      price: '₹4.40 Cr',
      priceNote: 'Onwards',
      features: ['Luxury Interiors', 'Multiple Balconies', 'Study Room', 'Premium Amenities']
    }
  ];

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-title">
          <h2>Pricing & Floor Plans</h2>
          <p>Choose your perfect home from our range of spacious apartments</p>
        </div>

        <div className="pricing-grid">
          {pricingData.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
              {plan.featured && <div className="featured-badge">Most Popular</div>}
              
              <div className="pricing-header">
                <h3>{plan.type}</h3>
                <p className="area">{plan.area}</p>
                <p className="area-type">{plan.areaType}</p>
              </div>

              <div className="pricing-price">
                <span className="price">{plan.price}</span>
                <span className="price-note">{plan.priceNote}</span>
              </div>

              <div className="pricing-features">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="feature">
                    <span className="check">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button className="btn btn-primary" onClick={onContactClick}>
                Get Price Breakup
              </button>
            </div>
          ))}
        </div>

        <div className="pricing-note">
          <p>* Prices are subject to change. Please contact us for the latest pricing and availability.</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
