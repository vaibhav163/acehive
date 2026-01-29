import React from 'react';
import './style.css';
import LogoImage from './121235.png';

export default function NavigationHeader() {
  return (
    <header className="header">
      <nav className="nav-container">
        <div className="nav-content">
          {/* Logo Section */}
          <div className="logo-section">
            <img 
              src={LogoImage} 
              alt="ACE Logo" 
              className="logo"
            />
          </div>

          {/* Navigation Menu */}
          <div className="nav-menu">
            <a href="#home" className="nav-link">Home</a>
            <a href="#overview" className="nav-link">Overview</a>
            <a href="#highlight" className="nav-link">Highlight</a>
            <a href="#price-list" className="nav-link">Price List</a>
            <a href="#amenities" className="nav-link">Amenities</a>
            <a href="#floor-plan" className="nav-link">Floor Plan</a>
            <a href="#location" className="nav-link">Location</a>
            <a href="#gallery" className="nav-link">Gallery</a>
          </div>

          {/* Contact Number */}
          <div className="contact-section">
            <a href="tel:+917042963903" className="contact-link">
              +91-7042963903
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}