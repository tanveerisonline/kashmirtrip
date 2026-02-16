// Service Detail Page Component
// Complete service details with gallery, reviews, booking

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaStar,
  FaMapMarkerAlt,
  FaUsers,
  FaClock,
  FaCheck,
} from "react-icons/fa";
import ROUTES from "../../config/routes";
import searchService from "../../services/searchService";
import PhotoGallery from "./PhotoGallery";
import ReviewsSection from "./ReviewsSection";
import ProviderInfo from "./ProviderInfo";
import PricingInfo from "./PricingInfo";
import BookingCard from "./BookingCard";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/ServiceDetail.css";

const ServiceDetailPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchServiceDetails = async () => {
      try {
        setLoading(true);
        const data = await searchService.getServiceDetail(serviceId);
        setService(data);
        setError(null);
      } catch (err) {
        setError(err.message || "Failed to load service details");
      } finally {
        setLoading(false);
      }
    };

    fetchServiceDetails();
  }, [serviceId]);

  if (loading) return <LoadingSpinner fullScreen />;
  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button
          onClick={() => navigate(ROUTES.SEARCH)}
          className="btn btn-primary"
        >
          Back to Search
        </button>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="error-container">
        <p>Service not found</p>
        <button
          onClick={() => navigate(ROUTES.SEARCH)}
          className="btn btn-primary"
        >
          Back to Search
        </button>
      </div>
    );
  }

  return (
    <div className="service-detail-page">
      <div className="container">
        {/* Header */}
        <div className="detail-header">
          <div className="detail-title-section">
            <h1>{service.title}</h1>
            <div className="detail-rating">
              <FaStar size={16} color="#ffc107" />
              <span>{service.rating}</span>
              <span className="review-count">
                ({service.reviewCount} reviews)
              </span>
            </div>
            <p className="detail-location">
              <FaMapMarkerAlt size={14} /> {service.location}
            </p>
          </div>

          <div className="detail-booking-card">
            <BookingCard service={service} />
          </div>
        </div>

        {/* Main Content */}
        <div className="detail-content">
          <main className="detail-main">
            {/* Photo Gallery */}
            <PhotoGallery photos={service.photos} />

            {/* Tabs */}
            <div className="detail-tabs">
              <button
                className={`tab ${activeTab === "overview" ? "active" : ""}`}
                onClick={() => setActiveTab("overview")}
              >
                Overview
              </button>
              <button
                className={`tab ${activeTab === "details" ? "active" : ""}`}
                onClick={() => setActiveTab("details")}
              >
                Details
              </button>
              <button
                className={`tab ${activeTab === "reviews" ? "active" : ""}`}
                onClick={() => setActiveTab("reviews")}
              >
                Reviews
              </button>
              <button
                className={`tab ${activeTab === "provider" ? "active" : ""}`}
                onClick={() => setActiveTab("provider")}
              >
                Provider Info
              </button>
            </div>

            {/* Tab Content */}
            <div className="detail-tab-content">
              {activeTab === "overview" && (
                <div className="overview-section">
                  <h2>About this {service.category}</h2>
                  <p>{service.description}</p>

                  <div className="highlights">
                    <h3>What's Included</h3>
                    <ul>
                      {service.inclusions?.map((item, idx) => (
                        <li key={idx}>
                          <FaCheck size={14} /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="info-grid">
                    <div className="info-item">
                      <FaClock size={20} />
                      <h4>Duration</h4>
                      <p>{service.duration}</p>
                    </div>
                    <div className="info-item">
                      <FaUsers size={20} />
                      <h4>Group Size</h4>
                      <p>Max {service.maxGuests} guests</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "details" && (
                <div className="details-section">
                  <h2>Details</h2>
                  <PricingInfo service={service} />
                </div>
              )}

              {activeTab === "reviews" && (
                <ReviewsSection
                  serviceId={serviceId}
                  reviews={service.reviews}
                />
              )}

              {activeTab === "provider" && (
                <ProviderInfo provider={service.provider} />
              )}
            </div>
          </main>

          {/* Sidebar */}
          <aside className="detail-sidebar">
            <div className="sticky-section">
              <BookingCard service={service} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailPage;
