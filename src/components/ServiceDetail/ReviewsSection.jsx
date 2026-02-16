// Reviews Section Component
// Display customer reviews and ratings

import React, { useState } from "react";
import { FaStar, FaUser } from "react-icons/fa";
import { formatTimeAgo } from "../../utils/formatters";
import "./styles/ServiceDetail.css";

const ReviewsSection = ({ serviceId, reviews = [] }) => {
  const [sortBy, setSortBy] = useState("recent"); // recent, helpful, rating

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === "recent") {
      return new Date(b.date) - new Date(a.date);
    } else if (sortBy === "helpful") {
      return b.helpful - a.helpful;
    } else if (sortBy === "rating") {
      return b.rating - a.rating;
    }
    return 0;
  });

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1)
      : 0;

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));

  return (
    <div className="reviews-section">
      <div className="reviews-header">
        <div className="rating-summary">
          <h3>{averageRating}</h3>
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                size={16}
                color={i < Math.round(averageRating) ? "#ffc107" : "#ddd"}
              />
            ))}
          </div>
          <p>Based on {reviews.length} reviews</p>
        </div>

        <div className="rating-distribution">
          {ratingCounts.map(({ star, count }) => (
            <div key={star} className="rating-bar">
              <span className="star-label">{star} ★</span>
              <div className="bar">
                <div
                  className="bar-fill"
                  style={{
                    width: `${(count / reviews.length) * 100}%`,
                  }}
                />
              </div>
              <span className="count">{count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="reviews-list-header">
        <h3>Customer Reviews</h3>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="recent">Most Recent</option>
          <option value="helpful">Most Helpful</option>
          <option value="rating">Highest Rating</option>
        </select>
      </div>

      <div className="reviews-list">
        {sortedReviews.map((review) => (
          <div key={review.id} className="review-item">
            <div className="review-header">
              <div className="reviewer-info">
                <div className="reviewer-avatar">
                  <FaUser size={20} />
                </div>
                <div>
                  <p className="reviewer-name">{review.author}</p>
                  <p className="review-date">{formatTimeAgo(review.date)}</p>
                </div>
              </div>
              <div className="review-rating">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    size={14}
                    color={i < review.rating ? "#ffc107" : "#ddd"}
                  />
                ))}
              </div>
            </div>

            <div className="review-content">
              <p className="review-text">{review.text}</p>
              {review.helpful !== undefined && (
                <p className="review-helpful">
                  {review.helpful} found this helpful
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewsSection;
