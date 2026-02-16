// Booking Confirmation Page Component
// Show after successful booking

import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FaCheckCircle, FaDownload, FaHome } from "react-icons/fa";
import ROUTES from "../../config/routes";
import bookingService from "../../services/bookingService";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Booking.css";

const BookingConfirmation = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const data = await bookingService.getBookingDetail(bookingId);
        setBooking(data);
      } catch (error) {
        console.error("Failed to fetch booking:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [bookingId]);

  if (loading) return <LoadingSpinner fullScreen />;
  if (!booking) return <div>Booking not found</div>;

  const handleDownloadReceipt = () => {
    // Implement receipt download
    alert("Receipt download feature coming soon");
  };

  return (
    <div className="booking-confirmation-page">
      <div className="container">
        <div className="confirmation-card">
          <div className="confirmation-header">
            <FaCheckCircle size={64} color="#28a745" />
            <h1>Booking Confirmed!</h1>
            <p>Your booking has been successfully confirmed</p>
          </div>

          <div className="confirmation-content">
            <div className="booking-ref">
              <p className="label">Booking Reference</p>
              <p className="ref-number">{booking.bookingId}</p>
              <p className="ref-info">Save this number for your records</p>
            </div>

            <div className="booking-details">
              <div className="detail-box">
                <h3>Service</h3>
                <p>{booking.serviceTitle}</p>
              </div>

              <div className="detail-box">
                <h3>Dates</h3>
                <p>
                  {booking.checkInDate} to {booking.checkOutDate}
                </p>
              </div>

              <div className="detail-box">
                <h3>Total Amount</h3>
                <p className="amount">₹{booking.totalAmount}</p>
              </div>
            </div>

            <div className="next-steps">
              <h3>What's Next?</h3>
              <ol>
                <li>
                  <span className="step-number">1</span>
                  <p>You'll receive a confirmation email shortly</p>
                </li>
                <li>
                  <span className="step-number">2</span>
                  <p>The provider will contact you to confirm details</p>
                </li>
                <li>
                  <span className="step-number">3</span>
                  <p>On the day, enjoy your experience!</p>
                </li>
              </ol>
            </div>

            <div className="actions">
              <button
                onClick={handleDownloadReceipt}
                className="btn btn-secondary"
              >
                <FaDownload /> Download Receipt
              </button>
              <Link to={ROUTES.HOME} className="btn btn-primary">
                <FaHome /> Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
