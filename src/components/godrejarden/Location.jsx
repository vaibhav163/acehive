import React from 'react';
import './Location.css';

const Location = () => {
  return (
    <section className="location" id="location">
      <div className="container">
        <div className="section-title">
          <h2>Prime Location</h2>
          <p>Strategically located in the heart of Greater Noida</p>
        </div>

        <div className="location-content">
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-icon">📍</div>
              <h3>Sigma 3, Greater Noida</h3>
              <p>Near Pari Chowk</p>
              <button className="btn btn-primary">Get Directions</button>
            </div>
          </div>

          <div className="location-info">
            <h3>Address</h3>
            <p className="address">
              Sigma Group Housing Society, Sigma III, Greater Noida, Uttar Pradesh 201315
            </p>

            <div className="landmarks">
              <h4>Nearby Landmarks</h4>
              <div className="landmark-list">
                <div className="landmark-item">
                  <span className="landmark-icon">🏥</span>
                  <div>
                    <strong>Healthcare</strong>
                    <p>Fortis Hospital, Ivory Hospital</p>
                  </div>
                </div>
                <div className="landmark-item">
                  <span className="landmark-icon">🛍️</span>
                  <div>
                    <strong>Shopping</strong>
                    <p>Grand Venice Mall, MSX Mall</p>
                  </div>
                </div>
                <div className="landmark-item">
                  <span className="landmark-icon">🎓</span>
                  <div>
                    <strong>Education</strong>
                    <p>IIMT College, KCC Institute</p>
                  </div>
                </div>
                <div className="landmark-item">
                  <span className="landmark-icon">✈️</span>
                  <div>
                    <strong>Airports</strong>
                    <p>Jewar Airport (upcoming), IGI Airport</p>
                  </div>
                </div>
                <div className="landmark-item">
                  <span className="landmark-icon">🍽️</span>
                  <div>
                    <strong>Dining</strong>
                    <p>Kalpam Cafe, Radisson Blu Hotel</p>
                  </div>
                </div>
                <div className="landmark-item">
                  <span className="landmark-icon">🎬</span>
                  <div>
                    <strong>Entertainment</strong>
                    <p>INOX Cinema, Cinepolis</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
