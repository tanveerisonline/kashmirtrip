// Booking Management Component
// Manage all bookings in the system

import React, { useEffect, useState } from "react";
import { FaSearch, FaEye, FaEdit, FaTrash } from "react-icons/fa";
import adminService from "../../services/adminService";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Admin.css";

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await adminService.getBookings({
          status: filterStatus,
        });
        setBookings(data.bookings);
      } catch (error) {
        console.error("Failed to fetch bookings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [filterStatus]);

  const filteredBookings = bookings.filter(
    (booking) =>
      booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.userName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        await adminService.cancelBooking(bookingId);
        setBookings((prev) =>
          prev.map((b) =>
            b.id === bookingId ? { ...b, status: "cancelled" } : b
          )
        );
      } catch (error) {
        console.error("Failed to cancel booking:", error);
      }
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="booking-management">
      <div className="container">
        <h1>Booking Management</h1>

        {/* Filters */}
        <div className="management-filters">
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search bookings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Bookings Table */}
        <table className="data-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Service</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.userName}</td>
                <td>{booking.serviceName}</td>
                <td>₹{booking.amount.toLocaleString()}</td>
                <td>
                  <span className={`status-badge ${booking.status}`}>
                    {booking.status}
                  </span>
                </td>
                <td>{new Date(booking.date).toLocaleDateString()}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => setSelectedBooking(booking)}
                      className="action-btn view"
                      title="View"
                    >
                      <FaEye />
                    </button>
                    {booking.status !== "completed" &&
                      booking.status !== "cancelled" && (
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="action-btn delete"
                          title="Cancel"
                        >
                          <FaTrash />
                        </button>
                      )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div className="modal-overlay" onClick={() => setSelectedBooking(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={() => setSelectedBooking(null)}
            >
              ×
            </button>
            <h2>Booking Details</h2>
            <div className="booking-details">
              <p>
                <strong>Booking ID:</strong> {selectedBooking.id}
              </p>
              <p>
                <strong>Customer:</strong> {selectedBooking.userName}
              </p>
              <p>
                <strong>Service:</strong> {selectedBooking.serviceName}
              </p>
              <p>
                <strong>Amount:</strong> ₹{selectedBooking.amount}
              </p>
              <p>
                <strong>Status:</strong> {selectedBooking.status}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingManagement;
