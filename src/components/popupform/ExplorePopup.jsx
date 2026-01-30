import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "./PopupForm.css"; // same theme styling

const ExplorePopup = ({ showExplorePopup, setShowExplorePopup }) => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendExploreEmail = async (e) => {
    e.preventDefault();

    emailjs
      .send(
        "YOUR_SERVICE_ID",
        "YOUR_EXPLORE_TEMPLATE_ID",
        formData,
        "YOUR_PUBLIC_KEY"
      )
      .then(() => {
        alert("Thanks! We will share the project details with you.");
        setShowExplorePopup(false);
      });
  };

  if (!showExplorePopup) return null;

  return (
    <div className="dark-popup-overlay">
      <div className="dark-popup-box">

        <button className="dark-close-btn" onClick={() => setShowExplorePopup(false)}>
          ×
        </button>

        <h2>Explore ACE HIVE</h2>
        <p style={{ textAlign: "center", marginBottom: "10px", color: "#bcd" }}>
          Get full project details instantly.
        </p>

        <form onSubmit={sendExploreEmail}>
          <label>Name</label>
          <input type="text" name="name" onChange={handleChange} required />

          <label>Mobile Number</label>
          <input type="text" name="mobile" onChange={handleChange} required />

          <label>Email Address</label>
          <input type="email" name="email" onChange={handleChange} required />

          <button type="submit" className="theme-btn">
            Send Details
          </button>
        </form>
      </div>
    </div>
  );
};

export default ExplorePopup;
