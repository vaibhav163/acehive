import React from 'react';
import './FloorPlan.css';

const FloorPlan = () => {
  return (
    <section className="floor-plan" id="floor-plan">
      <div className="container">
        <div className="section-title">
          <h2>Master Plan & Floor Plans</h2>
          <p>Thoughtfully designed layouts for modern living</p>
        </div>

        <div className="floor-plan-content">
          <div className="master-plan">
            <div className="plan-card">
              <div className="plan-placeholder">
                <div className="plan-icon"><img src="/path/to/master-plan-icon.png" alt="Master Plan Icon" /></div>
                <h3>Master Plan</h3>
                <p>Comprehensive layout of the entire project</p>
              </div>
              <button className="btn btn-outline">Download Master Plan</button>
            </div>
          </div>

          <div className="floor-plans-grid">
            <div className="plan-card">
              <div className="plan-placeholder">
                <div className="plan-icon">🏠</div>
                <h3>2 BHK Plans</h3>
                <p>1375 Sq Ft</p>
              </div>
              <button className="btn btn-outline">View Floor Plan</button>
            </div>

            <div className="plan-card">
              <div className="plan-placeholder">
                <div className="plan-icon">🏡</div>
                <h3>3 BHK Plans</h3>
                <p>1850 - 2450 Sq Ft</p>
              </div>
              <button className="btn btn-outline">View Floor Plan</button>
            </div>

            <div className="plan-card">
              <div className="plan-placeholder">
                <div className="plan-icon">🏰</div>
                <h3>4 BHK Plans</h3>
                <p>2700 Sq Ft</p>
              </div>
              <button className="btn btn-outline">View Floor Plan</button>
            </div>
          </div>
        </div>

        <div className="plan-features">
          <div className="plan-feature">
            <span className="feature-icon">✨</span>
            <div>
              <h4>Vastu Compliant</h4>
              <p>All layouts follow Vastu principles</p>
            </div>
          </div>
          <div className="plan-feature">
            <span className="feature-icon">🌞</span>
            <div>
              <h4>Natural Ventilation</h4>
              <p>Well-planned for maximum sunlight</p>
            </div>
          </div>
          <div className="plan-feature">
            <span className="feature-icon">🎨</span>
            <div>
              <h4>Modern Design</h4>
              <p>Contemporary architecture and interiors</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FloorPlan;
