// Featured Listings Component
// Shows featured services/destinations

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";
import ROUTES from "../../config/routes";
import searchService from "../../services/searchService";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Home.css";

const FeaturedListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeaturedListings = async () => {
      try {
        setLoading(true);
        const response = await searchService.searchServices({
          featured: true,
          limit: 6,
        });
        setListings(response.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedListings();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <p className="error">Failed to load listings</p>;

  return (
    <div className="listings-grid">
      {listings.map((listing) => (
        <Link
          key={listing.id}
          to={ROUTES.SERVICE_DETAIL.replace(":serviceId", listing.id)}
          className="listing-card"
        >
          <div className="listing-image">
            <img src={listing.image} alt={listing.title} />
            <div className="listing-badge">{listing.badge}</div>
          </div>

          <div className="listing-content">
            <h3>{listing.title}</h3>

            <div className="listing-location">
              <FaMapMarkerAlt size={14} />
              <span>{listing.location}</span>
            </div>

            <div className="listing-rating">
              <FaStar size={14} color="#ffc107" />
              <span>{listing.rating}</span>
              <span className="review-count">({listing.reviews} reviews)</span>
            </div>

            <div className="listing-price">
              <span className="price">₹{listing.price.toLocaleString()}</span>
              <span className="duration">per {listing.duration}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default FeaturedListings;
