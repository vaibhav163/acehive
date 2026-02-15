import React, { useState } from 'react';
import './Gallery.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { id: 1, title: 'Exterior View', category: 'exterior' },
    { id: 2, title: 'Clubhouse', category: 'amenities' },
    { id: 3, title: 'Swimming Pool', category: 'amenities' },
    { id: 4, title: 'Living Room', category: 'interior' },
    { id: 5, title: 'Bedroom', category: 'interior' },
    { id: 6, title: 'Kitchen', category: 'interior' },
    { id: 7, title: 'Landscaped Gardens', category: 'exterior' },
    { id: 8, title: 'Gymnasium', category: 'amenities' }
  ];

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="section-title">
          <h2>Project Gallery</h2>
          <p>Glimpse into your future home</p>
        </div>

        <div className="gallery-grid">
          {images.map((image) => (
            <div 
              key={image.id} 
              className="gallery-item"
              onClick={() => setSelectedImage(image)}
            >
              <div className="gallery-placeholder">
                <div className="gallery-icon">📷</div>
                <p>{image.title}</p>
              </div>
              <div className="gallery-overlay">
                <span className="view-icon">👁️</span>
                <p>Click to View</p>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-cta">
          <button className="btn btn-primary">Download Complete Gallery</button>
          <button className="btn btn-outline">Schedule Virtual Tour</button>
        </div>
      </div>

      {selectedImage && (
        <div className="gallery-modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content">
            <button className="close-modal">&times;</button>
            <div className="modal-image">
              <div className="modal-placeholder">
                <div className="modal-icon">🖼️</div>
                <h3>{selectedImage.title}</h3>
                <p>Image Preview</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
