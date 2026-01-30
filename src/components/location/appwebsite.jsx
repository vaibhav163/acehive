import React, { useState, useEffect } from 'react';
import './AceHiveWebsite.css';
import PopupForm from "../popupform/popupform.jsx";
import heroImage from "./2.webp";
import ExplorePopup from "../popupform/ExplorePopup.jsx";

const AceHiveWebsite = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
   const [showPopup, setShowPopup] = useState(false);
    const [showExplorePopup, setShowExplorePopup] = useState(false);
  const [scrollTriggered, setScrollTriggered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projectHighlights = [
    { icon: '🏢', value: '5 Acres', label: 'Premium Land' },
    { icon: '🏗️', value: 'G+17', label: 'Floors' },
    { icon: '🏪', value: '380+', label: 'Units' },
    { icon: '💰', value: '₹65 Lakh*', label: 'Starting Price' }
  ];

  const amenities = [
    { title: 'Auditoriums', icon: '🎭', image: '' },
    { title: 'Games Zone', icon: '🎮', image: '' },
    { title: 'Food Court', icon: '🍔', image: '' },
    { title: 'Multiplex', icon: '🎬', image: '' },
    { title: 'Indoor Sports', icon: '🏀', image: '' },
    { title: 'Restaurants', icon: '🍽️', image: '' },
    { title: 'Banquet Hall', icon: '🎉', image: '' },
    { title: 'High Speed Elevators', icon: '🛗', image: '' }
  ];

  const propertyTypes = [
    {
      title: 'Retail Shops',
      size: '350-700 Sq.Ft',
      features: ['Ground Floor', 'High Visibility', 'Premium Location'],
      image: heroImage 
    },
    {
      title: 'Food Court',
      size: '400-800 Sq.Ft',
      features: ['F&B Ready', 'High Footfall', 'Modern Infrastructure'],
      image: ''
    },
    {
      title: 'Studio Apartments',
      size: '400-770 Sq.Ft',
      features: ['Fully Furnished', 'High ROI', 'pre-leased by sarovar portico'],
      image: ''
    }
  ];

  const locationAdvantages = [
    { icon: '✈️', title: 'Jewar Airport', distance: '15 min' },
    { icon: '🎬', title: 'Film City', distance: 'Nearby' },
    { icon: '🏎️', title: 'F1 Track (BIC)', distance: '2 min' },
    { icon: '🏟️', title: 'Olympic Park', distance: 'Upcoming' }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="website-container">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-content">
          <div className="logo">
            <span className="logo-text">ACE HIVE</span>
            <span className="logo-tagline">Yamuna Expressway</span>
          </div>
          
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
          

          <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <li><a onClick={() => scrollToSection('home')}>Home</a></li>
            <li><a onClick={() => scrollToSection('overview')}>Overview</a></li>
            <li><a onClick={() => scrollToSection('properties')}>Properties</a></li>
            <li><a onClick={() => scrollToSection('amenities')}>Amenities</a></li>
            <li><a onClick={() => scrollToSection('location')}>Location</a></li>
            <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
          </ul>

          <button className="cta-nav-btn" onClick={() => setShowPopup(true)}>
            Book Site Visit
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">ACE HIVE</h1>
          <p className="hero-subtitle">Your Gateway to Commercial Success</p>
          <p className="hero-description">
            Premium Commercial Project at Sector 22A, Yamuna Expressway
          </p>
          <div className="hero-buttons">
            <button className="hero-btn primary" onClick={() => setShowExplorePopup(true)}>Explore Project</button>
            <button className="hero-btn secondary" onClick={() => setShowPopup(true)}>Download Brochure</button>
             <PopupForm showPopup={showPopup} setShowPopup={setShowPopup} />
              <ExplorePopup
        showExplorePopup={showExplorePopup}
        setShowExplorePopup={setShowExplorePopup}
      />
          </div>

          {/* Highlights */}
          <div className="hero-highlights">
            {projectHighlights.map((item, index) => (
              <div className="highlight-card" key={index}>
                <span className="highlight-icon">{item.icon}</span>
                <span className="highlight-value">{item.value}</span>
                <span className="highlight-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section id="overview" className="overview-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">About Project</span>
            <h2 className="section-title">Welcome to ACE HIVE</h2>
            <p className="section-description">
              A visionary commercial project redefining the retail landscape of Yamuna Expressway
            </p>
          </div>

          <div className="overview-grid">
            <div className="overview-content">
              <h3>Strategic Commercial Hub</h3>
              <p>
                ACE HIVE is strategically located in Sector 22A along the Yamuna Expressway, 
                offering unparalleled connectivity to major developments including Jewar International 
                Airport, Film City, and the Buddh International Circuit.
              </p>
              <p>
                Spread across 5 acres of premium corner land, this G+17 tower project features 
                retail shops, food courts, restaurants, multiplex, gaming zones, banquet halls, 
                and modern studio apartments.
              </p>
              
              <div className="rera-info">
                <strong>RERA Registered:</strong> UPRERAPRJ939595/03/2025
              </div>

              <ul className="overview-features">
                <li>✓ Part of 100-acre ACE Acreville Township</li>
                <li>✓ 380+ Commercial Units</li>
                <li>✓ World-Class Amenities</li>
                <li>✓ High ROI Potential</li>
                <li>✓ Delivery by September 2028</li>
              </ul>
            </div>

            <div className="overview-image">
              <div className="image-placeholder">
                <span className="placeholder-text">Project Image</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Property Types Section */}
      <section id="properties" className="properties-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">Investment Options</span>
            <h2 className="section-title">Property Types</h2>
            <p className="section-description">
              Choose from diverse commercial opportunities designed for maximum returns
            </p>
          </div>

          <div className="properties-grid">
            {propertyTypes.map((property, index) => (
              <div className="property-card" key={index}>
                <div className="property-image">
                  {property.image ? (
                    <img src={property.image} alt={property.title} />
                  ) : (
                    <div className="property-placeholder">
                      <span>🏢</span>
                    </div>
                  )}
                </div>
                
                <div className="property-content">
                  <h3>{property.title}</h3>
                  <div className="property-size">
                    <span className="size-icon">📏</span>
                    <span>{property.size}</span>
                  </div>

                  <ul className="property-features">
                    {property.features.map((feature, idx) => (
                      <li key={idx}>
                        <span className="feature-check">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button className="property-btn">Get Price Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="amenities-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">World-Class Facilities</span>
            <h2 className="section-title">Premium Amenities</h2>
            <p className="section-description">
              Experience luxury and convenience with state-of-the-art amenities
            </p>
          </div>

          <div className="amenities-grid">
            {amenities.map((amenity, index) => (
              <div className="amenity-item" key={index}>
                <div className="amenity-icon">{amenity.icon}</div>
                <h4>{amenity.title}</h4>
              </div>
            ))}
          </div>

          <div className="additional-amenities">
            <h3>Additional Features</h3>
            <div className="features-tags">
              <span>24/7 Security</span>
              <span>CCTV Surveillance</span>
              <span>Reserved Parking</span>
              <span>Car Parking</span>
              <span>Power Backup</span>
              <span>24/7 Water Supply</span>
              <span>WiFi in Common Areas</span>
              <span>Fire Safety</span>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="location-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">Strategic Position</span>
            <h2 className="section-title">Prime Location</h2>
            <p className="section-description">
              Situated at the heart of Yamuna Expressway's growth corridor
            </p>
          </div>

          <div className="location-grid">
            {locationAdvantages.map((loc, index) => (
              <div className="location-card" key={index}>
                <span className="location-icon">{loc.icon}</span>
                <h4>{loc.title}</h4>
                <p>{loc.distance}</p>
              </div>
            ))}
          </div>

          <div className="map-container">
            <div className="map-placeholder">
              <span>🗺️ Interactive Map</span>
              <p>Add Google Maps embed here</p>
            </div>
          </div>

          <div className="connectivity-info">
            <h3>Excellent Connectivity</h3>
            <ul>
              <li>• Yamuna Expressway - Direct Access</li>
              <li>• 15 minutes to Jewar International Airport</li>
              <li>• 2 minutes to Buddh International Circuit (F1 Track)</li>
              <li>• Close to Film City & Olympic Park</li>
              <li>• Easy access to Delhi, Noida, Greater Noida</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Developer Section */}
      <section className="developer-section">
        <div className="section-container">
          <div className="developer-content">
            <div className="developer-info">
              <h2>About ACE Group</h2>
              <p>
                Established in 2010 by Ajay Choudhary, ACE Group is a renowned real estate 
                developer with over 15 years of experience. With 10+ completed projects and 
                17 million sq.ft of delivered space, ACE Group is known for timely delivery, 
                quality construction, and customer satisfaction.
              </p>
              <p>
                ACE Group specializes in creating residential and commercial spaces that blend 
                luxury, innovation, and functionality. Every project reflects modern design, 
                strategic location, and world-class amenities.
              </p>
            </div>
            <div className="developer-stats">
              <div className="stat-box">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">10+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat-box">
                <span className="stat-number">17M+</span>
                <span className="stat-label">Sq.Ft Delivered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <div className="section-header">
            <span className="section-tag">Get in Touch</span>
            <h2 className="section-title">Contact Us</h2>
            <p className="section-description">
              Schedule a site visit or get more information about ACE HIVE
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-form">
              <h3>Request a Callback</h3>
              <form>
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Email Address" required />
                <input type="tel" placeholder="Phone Number" required />
                <select>
                  <option>Select Property Type</option>
                  <option>Retail Shop</option>
                  <option>Food Court</option>
                  <option>Studio Apartment</option>
                </select>
                <textarea placeholder="Your Message" rows="4"></textarea>
                <button type="submit" className="submit-btn">Send Inquiry</button>
              </form>
            </div>

            <div className="contact-info">
              <h3>Project Information</h3>
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <strong>Address</strong>
                  <p>Plot No. C1, Sector 22A, Yamuna Expressway, Greater Noida</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <strong>Phone</strong>
                  <p>+91 XXXXX XXXXX</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">✉️</span>
                <div>
                  <strong>Email</strong>
                  <p>info@acehive.com</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">🕐</span>
                <div>
                  <strong>Timings</strong>
                  <p>Mon - Sun: 9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ACE HIVE</h3>
            <p>Premium Commercial Project</p>
            <p>Yamuna Expressway, Greater Noida</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a onClick={() => scrollToSection('overview')}>About Project</a></li>
              <li><a onClick={() => scrollToSection('properties')}>Properties</a></li>
              <li><a onClick={() => scrollToSection('amenities')}>Amenities</a></li>
              <li><a onClick={() => scrollToSection('location')}>Location</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <p>RERA: UPRERAPRJ939595/03/2025</p>
            <p>Visit: up-rera.in</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 ACE HIVE. All Rights Reserved.</p>
          <p>Disclaimer: This website is for informational purposes only.</p>
        </div>
      </footer>

      {/* Floating CTA */}
      <button className="floating-cta">
        📞 Call Now
      </button>
    </div>
  );
};

export default AceHiveWebsite;