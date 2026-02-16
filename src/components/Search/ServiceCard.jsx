// Service Card Component
// Individual service card in search results

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaStar,
  FaMapMarkerAlt,
  FaUsers,
  FaClock,
  FaHeart,
  FaRegHeart,
} from "react-icons/fa";
import ROUTES from "../../config/routes";
import { useDispatch } from "react-redux";
import {
  addSavedService,
  removeSavedService,
} from "../../redux/slices/userSlice";
import "./styles/Search.css";

const ServiceCard = ({ service }) => {
  const dispatch = useDispatch();
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveToggle = (e) => {
    e.preventDefault();
    if (isSaved) {
      dispatch(removeSavedService(service.id));
    } else {
      dispatch(addSavedService(service));
    }
    setIsSaved(!isSaved);
  };

  return (
    <Link
      to={ROUTES.SERVICE_DETAIL.replace(":serviceId", service.id)}
      className="service-card"
    >
      <div className="service-card-image">
        <img src={service.image} alt={service.title} />
        <button
          className="save-btn"
          onClick={handleSaveToggle}
          title={isSaved ? "Remove from saved" : "Save for later"}
        >
          {isSaved ? (
            <FaHeart size={20} color="#ff6b35" />
          ) : (
            <FaRegHeart size={20} />
          )}
        </button>
        {service.badge && <span className="badge">{service.badge}</span>}
      </div>

      <div className="service-card-content">
        <div className="service-card-header">
          <h3>{service.title}</h3>
          <div className="service-card-rating">
            <FaStar size={14} color="#ffc107" />
            <span className="rating">{service.rating}</span>
            <span className="reviews">({service.reviewCount})</span>
          </div>
        </div>

        <div className="service-card-details">
          <p className="location">
            <FaMapMarkerAlt size={14} /> {service.location}
          </p>
          <p className="description">{service.description}</p>

          <div className="service-card-meta">
            <span>
              <FaClock size={14} /> {service.duration}
            </span>
            <span>
              <FaUsers size={14} /> Max {service.maxGuests} guests
            </span>
          </div>
        </div>

        <div className="service-card-footer">
          <div className="price">
            <span className="amount">₹{service.price.toLocaleString()}</span>
            <span className="per">per {service.priceUnit}</span>
          </div>
          <button className="btn btn-primary btn-small">View Details</button>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
