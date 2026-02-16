// Booking History Component
// View past and upcoming bookings

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCalendar,
  FaMapMarkerAlt,
  FaStar,
  FaChevronRight,
} from "react-icons/fa";
import ROUTES from "../../config/routes";
import bookingService from "../../services/bookingService";
import { BOOKING_STATUS } from "../../utils/constants";
import { formatDate, formatCurrency } from "../../utils/formatters";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Profile.css";

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all"); // all, upcoming, completed, cancelled

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await bookingService.getBookings({ status: filterStatus });
        setBookings(data.bookings);
      } catch (error) {
        console.error("Failed to fetch bookings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [filterStatus]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="booking-history">
      <h2>My Bookings</h2>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {["all", "upcoming", "completed", "cancelled"].map((status) => (
          <button
            key={status}
            className={`filter-tab ${filterStatus === status ? "active" : ""}`}
            onClick={() => setFilterStatus(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>No bookings found</p>
          <Link to={ROUTES.SEARCH} className="btn btn-primary">
            Browse Services
          </Link>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <Link
              key={booking.id}
              to={ROUTES.BOOKING_DETAIL.replace(":bookingId", booking.id)}
              className="booking-item"
            >
              <div className="booking-image">
                <img src={booking.serviceImage} alt={booking.serviceTitle} />
              </div>

              <div className="booking-details">
                <h3>{booking.serviceTitle}</h3>
                <p className="location">
                  <FaMapMarkerAlt size={14} /> {booking.location}
                </p>
                <p className="dates">
                  <FaCalendar size={14} /> {formatDate(booking.checkInDate)} to{" "}
                  {formatDate(booking.checkOutDate)}
                </p>
              </div>

              <div className="booking-status">
                <span className={`status-badge ${booking.status}`}>
                  {booking.status.toUpperCase()}
                </span>
              </div>

              <div className="booking-price">
                <p className="amount">{formatCurrency(booking.totalAmount)}</p>
                <p className="guests">{booking.guests} guests</p>
              </div>

              <FaChevronRight className="chevron" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingHistory;
