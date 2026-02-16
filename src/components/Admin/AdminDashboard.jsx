// Admin Dashboard Component
// Main admin panel with statistics and management options

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaShoppingCart,
  FaIndianRupee,
  FaExclamationTriangle,
  FaChartLine,
  FaCogs,
} from "react-icons/fa";
import ROUTES from "../../config/routes";
import adminService from "../../services/adminService";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Admin.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("month"); // day, week, month, year

  // Verify admin access
  useEffect(() => {
    if (user?.role !== "admin") {
      navigate(ROUTES.HOME);
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const data = await adminService.getDashboardStats(period);
        setDashboard(data);
      } catch (error) {
        console.error("Failed to fetch dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [period]);

  if (loading) return <LoadingSpinner fullScreen />;
  if (!dashboard) return <div>Error loading dashboard</div>;

  return (
    <div className="admin-dashboard">
      <div className="container">
        {/* Header */}
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <div className="header-controls">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="period-select"
            >
              <option value="day">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
            <button className="btn btn-secondary">Export Report</button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <StatCard
            icon={<FaUsers size={24} />}
            title="Total Users"
            value={dashboard.totalUsers}
            change={dashboard.usersChange}
            color="blue"
          />
          <StatCard
            icon={<FaShoppingCart size={24} />}
            title="Total Bookings"
            value={dashboard.totalBookings}
            change={dashboard.bookingsChange}
            color="green"
          />
          <StatCard
            icon={<FaIndianRupee size={24} />}
            title="Total Revenue"
            value={`₹${dashboard.totalRevenue.toLocaleString()}`}
            change={dashboard.revenueChange}
            color="purple"
          />
          <StatCard
            icon={<FaExclamationTriangle size={24} />}
            title="Pending Disputes"
            value={dashboard.pendingDisputes}
            change={dashboard.disputesChange}
            color="red"
          />
        </div>

        {/* Charts & Data */}
        <div className="dashboard-content">
          {/* Revenue Chart */}
          <div className="dashboard-section">
            <h2>Revenue Overview</h2>
            <div className="chart-container">
              <div className="chart-placeholder">
                {/* Add Chart.js or similar library */}
                Revenue Chart - Implement with Chart.js
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="dashboard-section">
            <h2>Recent Bookings</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>User</th>
                  <th>Service</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.recentBookings?.map((booking) => (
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
                      <button className="action-btn">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Management Shortcuts */}
          <div className="dashboard-section">
            <h2>Management</h2>
            <div className="management-grid">
              <ManagementCard
                icon={<FaUsers />}
                title="Manage Users"
                description="View and manage user accounts"
                onClick={() => navigate(ROUTES.ADMIN_USERS)}
              />
              <ManagementCard
                icon={<FaShoppingCart />}
                title="Manage Bookings"
                description="View and manage bookings"
                onClick={() => navigate(ROUTES.ADMIN_BOOKINGS)}
              />
              <ManagementCard
                icon={<FaExclamationTriangle />}
                title="Manage Disputes"
                description="Handle dispute resolution"
                onClick={() => navigate(ROUTES.ADMIN_DISPUTES)}
              />
              <ManagementCard
                icon={<FaChartLine />}
                title="Financial Reports"
                description="View financial analytics"
                onClick={() => navigate(ROUTES.ADMIN_ANALYTICS)}
              />
              <ManagementCard
                icon={<FaCogs />}
                title="Site Settings"
                description="Manage system configuration"
                onClick={() => {}}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Stat Card Component
const StatCard = ({ icon, title, value, change, color }) => {
  const isPositive = change >= 0;

  return (
    <div className={`stat-card stat-${color}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <p className="stat-title">{title}</p>
        <p className="stat-value">{value}</p>
        <p className={`stat-change ${isPositive ? "positive" : "negative"}`}>
          {isPositive ? "+" : ""}
          {change}% from last period
        </p>
      </div>
    </div>
  );
};

// Management Card Component
const ManagementCard = ({ icon, title, description, onClick }) => {
  return (
    <div className="management-card" onClick={onClick}>
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="card-btn">Manage →</button>
    </div>
  );
};

export default AdminDashboard;
