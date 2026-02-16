// Booking Step 3 Component
// Review booking and confirm

import React from "react";
import { FaCheckCircle, FaLock, FaArrowLeft } from "react-icons/fa";
import { formatDate, formatCurrency } from "../../utils/formatters";
import "./styles/Booking.css";

const BookingStep3 = ({
  service,
  booking,
  onComplete,
  onBack,
  isSubmitting,
}) => {
  return (
    <div className="booking-step-3">
      <div className="confirmation-header">
        <FaCheckCircle size={48} color="#28a745" />
        <h2>Review Your Booking</h2>
        <p>Please verify all details before confirming</p>
      </div>

      {/* Service Details */}
      <div className="review-section">
        <h3>Service Details</h3>
        <div className="review-item">
          <span className="label">Service</span>
          <span className="value">{service.title}</span>
        </div>
        <div className="review-item">
          <span className="label">Location</span>
          <span className="value">{service.location}</span>
        </div>
      </div>

      {/* Booking Details */}
      <div className="review-section">
        <h3>Your Booking</h3>
        <div className="review-item">
          <span className="label">Check-In</span>
          <span className="value">{formatDate(booking.checkInDate)}</span>
        </div>
        <div className="review-item">
          <span className="label">Check-Out</span>
          <span className="value">{formatDate(booking.checkOutDate)}</span>
        </div>
        <div className="review-item">
          <span className="label">Guests</span>
          <span className="value">{booking.guests}</span>
        </div>
        {booking.specialRequests && (
          <div className="review-item">
            <span className="label">Special Requests</span>
            <span className="value">{booking.specialRequests}</span>
          </div>
        )}
      </div>

      {/* Insurance */}
      {booking.insurance && (
        <div className="review-section">
          <h3>Trip Insurance</h3>
          <div className="review-item">
            <span className="label">Coverage Type</span>
            <span className="value capitalize">{booking.insuranceType}</span>
          </div>
          <div className="review-item">
            <span className="label">Premium</span>
            <span className="value">₹{booking.insuranceCost}</span>
          </div>
        </div>
      )}

      {/* Price Breakdown */}
      <div className="review-section price-breakdown">
        <h3>Price Breakdown</h3>
        <div className="review-item">
          <span className="label">Base Price</span>
          <span className="value">{formatCurrency(service.price)}</span>
        </div>
        <div className="review-item">
          <span className="label">Quantity</span>
          <span className="value">× {booking.guests}</span>
        </div>
        {booking.insurance && (
          <div className="review-item">
            <span className="label">Insurance</span>
            <span className="value">
              {formatCurrency(booking.insuranceCost)}
            </span>
          </div>
        )}
        <div className="review-item total">
          <span className="label">Total Amount</span>
          <span className="value">{formatCurrency(booking.totalPrice)}</span>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="terms-section">
        <h3>Terms & Conditions</h3>
        <div className="terms-content">
          <input type="checkbox" id="acceptTerms" />
          <label htmlFor="acceptTerms">
            I agree to the terms and conditions and cancellation policy
          </label>
        </div>
      </div>

      {/* Payment Safety Info */}
      <div className="payment-safety">
        <FaLock size={16} />
        <p>
          <strong>Payment Protected:</strong> Your payment is held in escrow and
          released only after you confirm the service has been delivered
          satisfactorily.
        </p>
      </div>

      {/* Actions */}
      <div className="step-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onBack}
          disabled={isSubmitting}
        >
          <FaArrowLeft /> Back
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onComplete}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Processing..." : "Confirm & Pay"}
        </button>
      </div>
    </div>
  );
};

export default BookingStep3;
