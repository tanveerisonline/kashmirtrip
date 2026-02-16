// Provider Info Component
// Display service provider information

import React from "react";
import { Link } from "react-router-dom";
import {
  FaStar,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";
import ROUTES from "../../config/routes";
import "./styles/ServiceDetail.css";

const ProviderInfo = ({ provider }) => {
  if (!provider) return null;

  return (
    <div className="provider-info">
      <div className="provider-header">
        <div className="provider-avatar">
          <img src={provider.avatar} alt={provider.name} />
        </div>

        <div className="provider-details">
          <div className="provider-name-section">
            <h2>{provider.name}</h2>
            {provider.verified && (
              <span className="verified-badge">
                <FaCheckCircle /> Verified
              </span>
            )}
          </div>

          <div className="provider-rating">
            <FaStar size={14} color="#ffc107" />
            <span>{provider.rating}</span>
            <span className="review-count">
              ({provider.reviewCount} reviews)
            </span>
          </div>

          <div className="provider-stats">
            <div className="stat">
              <span className="label">Response Time</span>
              <span className="value">{provider.responseTime}</span>
            </div>
            <div className="stat">
              <span className="label">Services</span>
              <span className="value">{provider.serviceCount}</span>
            </div>
            <div className="stat">
              <span className="label">Members</span>
              <span className="value">{provider.memberSince}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="provider-content">
        <h3>About Provider</h3>
        <p>{provider.bio}</p>

        <h3>Contact Information</h3>
        <div className="contact-info">
          <p>
            <FaPhone size={14} /> {provider.phone}
          </p>
          <p>
            <FaEnvelope size={14} /> {provider.email}
          </p>
          <p>
            <FaMapMarkerAlt size={14} /> {provider.location}
          </p>
        </div>

        <Link
          to={ROUTES.PROVIDER_PROFILE.replace(":providerId", provider.id)}
          className="btn btn-secondary"
        >
          View All Services
        </Link>
      </div>
    </div>
  );
};

export default ProviderInfo;
