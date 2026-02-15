import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-title">
          <h2>Welcome to Godrej Arden</h2>
          <p>Experience Luxury Living in Greater Noida</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>
              Godrej Arden is a lavish project in Sigma III, Greater Noida, presenting 2 BHK, 3 BHK, and 4 BHK apartments. 
              Located near Pari Chowk, Greater Noida, the project features 9 high-rise towers with luxurious homes that come 
              with ample space, well-lit interiors, and every corner that speaks of elegance.
            </p>
            <p>
              There are also 23 boutique retail spaces within the premises. The apartment entrance is welcoming and spacious 
              for you to host your family and friends. Living and dining rooms are spacious to fit a good number of people.
            </p>
            <p>
              There are only 90 families per acre, ensuring low-density living. The project is a well-driven community of 
              like-minded individuals with only four apartments per floor for exclusivity.
            </p>
          </div>

          <div className="about-highlights">
            <div className="highlight-card">
              <div className="highlight-icon">🏘️</div>
              <h3>Low Density</h3>
              <p>Only 90 families per acre</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🌟</div>
              <h3>Exclusive Living</h3>
              <p>4 apartments per floor</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🏪</div>
              <h3>Retail Spaces</h3>
              <p>23 boutique retail spaces</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🏋️</div>
              <h3>G+2 Clubhouse</h3>
              <p>World-class amenities</p>
            </div>
          </div>
        </div>

        <div className="connectivity">
          <h3>Prime Connectivity</h3>
          <div className="connectivity-grid">
            <div className="connectivity-item">
              <span>🛣️</span>
              <p>Yamuna & Noida Expressways</p>
            </div>
            <div className="connectivity-item">
              <span>✈️</span>
              <p>Upcoming Jewar Airport</p>
            </div>
            <div className="connectivity-item">
              <span>🚗</span>
              <p>Eastern Peripheral Expressway</p>
            </div>
            <div className="connectivity-item">
              <span>🏥</span>
              <p>Fortis & Ivory Hospitals</p>
            </div>
            <div className="connectivity-item">
              <span>🛍️</span>
              <p>Grand Venice Mall & MSX Mall</p>
            </div>
            <div className="connectivity-item">
              <span>🎓</span>
              <p>Top Educational Institutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
