// Saved Services Component
// View wishlist/saved services

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FaHeart, FaMapMarkerAlt, FaStar, FaTrash } from "react-icons/fa";
import ROUTES from "../../config/routes";
import { formatCurrency } from "../../utils/formatters";
import "./styles/Profile.css";

const SavedServices = () => {
  const savedServices = useSelector((state) => state.user.savedServices);

  if (!savedServices || savedServices.length === 0) {
    return (
      <div className="saved-services">
        <h2>Saved Services</h2>
        <div className="empty-state">
          <p>You haven't saved any services yet</p>
          <Link to={ROUTES.SEARCH} className="btn btn-primary">
            Browse Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="saved-services">
      <h2>Saved Services ({savedServices.length})</h2>

      <div className="saved-grid">
        {savedServices.map((service) => (
          <Link
            key={service.id}
            to={ROUTES.SERVICE_DETAIL.replace(":serviceId", service.id)}
            className="saved-card"
          >
            <div className="saved-image">
              <img src={service.image} alt={service.title} />
              <button className="unsave-btn" title="Remove from saved">
                <FaHeart size={20} color="#ff6b35" />
              </button>
            </div>

            <div className="saved-info">
              <h3>{service.title}</h3>
              <p className="location">
                <FaMapMarkerAlt size={14} /> {service.location}
              </p>
              <div className="saved-rating">
                <FaStar size={14} color="#ffc107" />
                <span>{service.rating}</span>
              </div>
              <p className="price">{formatCurrency(service.price)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SavedServices;
