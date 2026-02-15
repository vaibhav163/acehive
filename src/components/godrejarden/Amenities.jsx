import React from 'react';
import './Amenities.css';

const Amenities = () => {
  const amenities = [
    { icon: '🏊', name: 'Swimming Pool', description: 'Olympic-sized pool' },
    { icon: '🏀', name: 'Basketball Court', description: 'Professional court' },
    { icon: '🧘', name: 'Yoga Deck', description: 'Peaceful meditation area' },
    { icon: '🏋️', name: 'Gymnasium', description: 'Fully equipped gym' },
    { icon: '🏛️', name: 'Clubhouse', description: 'G+2 luxury clubhouse' },
    { icon: '🎮', name: 'Indoor Games', description: 'Multiple game zones' },
    { icon: '👶', name: "Kids' Play Area", description: 'Safe play zone' },
    { icon: '⚽', name: 'Multipurpose Court', description: 'Sports activities' },
    { icon: '📹', name: 'CCTV Surveillance', description: '24/7 security' },
    { icon: '🌳', name: 'Landscaped Gardens', description: 'Lush greenery' },
    { icon: '🚗', name: 'Covered Parking', description: 'Ample parking space' },
    { icon: '⚡', name: 'Power Backup', description: '100% power backup' }
  ];

  return (
    <section className="amenities" id="amenities">
      <div className="container">
        <div className="section-title">
          <h2>World-Class Amenities</h2>
          <p>Experience luxury lifestyle with premium facilities</p>
        </div>

        <div className="amenities-grid">
          {amenities.map((amenity, index) => (
            <div key={index} className="amenity-card">
              <div className="amenity-icon">{amenity.icon}</div>
              <h3>{amenity.name}</h3>
              <p>{amenity.description}</p>
            </div>
          ))}
        </div>

        <div className="amenities-cta">
          <h3>Discover More Amenities</h3>
          <p>Experience the complete range of facilities designed for your comfort and convenience</p>
          <button className="btn btn-primary">Download Amenities Brochure</button>
        </div>
      </div>
    </section>
  );
};

export default Amenities;
