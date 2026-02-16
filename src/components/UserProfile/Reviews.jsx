// My Reviews Component
// Display submitted reviews

import React, { useEffect, useState } from "react";
import { FaStar, FaEdit, FaTrash } from "react-icons/fa";
import { formatTimeAgo } from "../../utils/formatters";
import userService from "../../services/userService";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Profile.css";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const data = await userService.getMyReviews();
        setReviews(data);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  if (loading) return <LoadingSpinner />;

  if (reviews.length === 0) {
    return (
      <div className="my-reviews">
        <h2>My Reviews</h2>
        <div className="empty-state">
          <p>You haven't written any reviews yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-reviews">
      <h2>My Reviews ({reviews.length})</h2>

      <div className="reviews-list">
        {reviews.map((review) => (
          <div key={review.id} className="review-card">
            <div className="review-header">
              <h3>{review.serviceTitle}</h3>
              <p className="date">{formatTimeAgo(review.createdAt)}</p>
            </div>

            <div className="review-rating">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  size={16}
                  color={i < review.rating ? "#ffc107" : "#ddd"}
                />
              ))}
            </div>

            <p className="review-text">{review.text}</p>

            <div className="review-actions">
              <button className="action-btn" title="Edit">
                <FaEdit /> Edit
              </button>
              <button className="action-btn delete" title="Delete">
                <FaTrash /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
