// Photo Gallery Component
// Full-screen photo gallery with lightbox

import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import "./styles/ServiceDetail.css";

const PhotoGallery = ({ photos = [] }) => {
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [isLightbox, setIsLightbox] = useState(false);

  const handleNext = () => {
    setSelectedPhoto((prev) => (prev + 1) % photos.length);
  };

  const handlePrev = () => {
    setSelectedPhoto((prev) => (prev - 1 + photos.length) % photos.length);
  };

  if (!photos || photos.length === 0) {
    return <div className="photo-gallery-empty">No photos available</div>;
  }

  return (
    <>
      <div className="photo-gallery">
        <div className="main-photo" onClick={() => setIsLightbox(true)}>
          <img src={photos[selectedPhoto]} alt={`Photo ${selectedPhoto + 1}`} />
          <div className="photo-count">
            {selectedPhoto + 1} / {photos.length}
          </div>
          <button className="photo-expand">Click to expand</button>
        </div>

        <div className="photo-thumbnails">
          {photos.slice(0, 4).map((photo, idx) => (
            <div
              key={idx}
              className={`thumbnail ${idx === selectedPhoto ? "active" : ""}`}
              onClick={() => setSelectedPhoto(idx)}
            >
              <img src={photo} alt={`Thumbnail ${idx + 1}`} />
              {idx === 3 && photos.length > 4 && (
                <div className="more-photos">+{photos.length - 4}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {isLightbox && (
        <div className="lightbox" onClick={() => setIsLightbox(false)}>
          <div className="lightbox-content">
            <button
              className="lightbox-close"
              onClick={() => setIsLightbox(false)}
            >
              <FaTimes size={24} />
            </button>

            <button className="lightbox-prev" onClick={handlePrev}>
              <FaChevronLeft size={32} />
            </button>

            <img
              src={photos[selectedPhoto]}
              alt={`Photo ${selectedPhoto + 1}`}
            />

            <button className="lightbox-next" onClick={handleNext}>
              <FaChevronRight size={32} />
            </button>

            <div className="lightbox-counter">
              {selectedPhoto + 1} / {photos.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PhotoGallery;
