// Booking Card Component
// Quick booking summary card (sidebar)

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import ROUTES from "../../config/routes";
import { formatCurrency } from "../../utils/formatters";
import "./styles/ServiceDetail.css";

const BookingCard = ({ service }) => {
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const [guests, setGuests] = useState(1);

  const totalPrice =
    ((service.price || 0) + (service.serviceFee || 0)) * guests;

  const handleBooking = () => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
    } else {
      navigate(ROUTES.BOOKING.replace(":serviceId", service.id), {
        state: { guests, totalPrice },
      });
    }
  };

  return (
    <div className="booking-card">
      <div className="booking-card-header">
        <span className="price">{formatCurrency(service.price)}</span>
        <span className="per-unit">per {service.priceUnit || "day"}</span>
      </div>

      <div className="booking-card-content">
        <div className="guests-selector">
          <label htmlFor="guests">Number of Guests</label>
          <select
            id="guests"
            value={guests}
            onChange={(e) => setGuests(parseInt(e.target.value))}
          >
            {[...Array(service.maxGuests || 6)].map((_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1} {i === 0 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="booking-summary">
          <div className="summary-item">
            <span>Subtotal</span>
            <span>{formatCurrency(service.price * guests)}</span>
          </div>
          {service.serviceFee && (
            <div className="summary-item">
              <span>Service Fee</span>
              <span>{formatCurrency(service.serviceFee * guests)}</span>
            </div>
          )}
          <div className="summary-item total">
            <span>Total</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>
        </div>

        <button onClick={handleBooking} className="btn btn-primary btn-full">
          Book Now
        </button>

        <p className="booking-note">You won't be charged yet</p>
      </div>
    </div>
  );
};

export default BookingCard;
