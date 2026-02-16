// Provider Management Component
// Manage service providers/sellers

import React, { useEffect, useState } from "react";
import {
  FaSearch,
  FaEdit,
  FaTrash,
  FaBan,
  FaCheckCircle,
  FaToggleOn,
} from "react-icons/fa";
import adminService from "../../services/adminService";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Admin.css";

const ProviderManagement = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const data = await adminService.getProviders({
          status: filterStatus,
          page: currentPage,
          limit: itemsPerPage,
        });
        setProviders(data.providers);
      } catch (error) {
        console.error("Failed to fetch providers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProviders();
  }, [filterStatus, currentPage]);

  const filteredProviders = providers.filter((provider) =>
    provider.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApprove = async (providerId) => {
    try {
      await adminService.approveProvider(providerId);
      setProviders((prev) =>
        prev.map((p) =>
          p.id === providerId ? { ...p, status: "approved" } : p
        )
      );
    } catch (error) {
      console.error("Failed to approve provider:", error);
    }
  };

  const handleReject = async (providerId, reason) => {
    try {
      await adminService.rejectProvider(providerId, reason);
      setProviders((prev) => prev.filter((p) => p.id !== providerId));
    } catch (error) {
      console.error("Failed to reject provider:", error);
    }
  };

  const handleToggleSuspend = async (providerId, currentStatus) => {
    try {
      await adminService.toggleProviderStatus(providerId);
      setProviders((prev) =>
        prev.map((p) =>
          p.id === providerId ? { ...p, suspended: !currentStatus } : p
        )
      );
    } catch (error) {
      console.error("Failed to update provider:", error);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="provider-management">
      <div className="container">
        <h1>Provider Management</h1>

        {/* Filters */}
        <div className="management-filters">
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search providers..."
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
            <option value="pending">Pending Approval</option>
            <option value="approved">Approved</option>
            <option value="suspended">Suspended</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {/* Providers Table */}
        <table className="data-table">
          <thead>
            <tr>
              <th>Provider Name</th>
              <th>Email</th>
              <th>Services</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProviders.map((provider) => (
              <tr key={provider.id}>
                <td>
                  <div className="provider-info">
                    <img src={provider.avatar} alt={provider.name} />
                    <span>{provider.name}</span>
                  </div>
                </td>
                <td>{provider.email}</td>
                <td>{provider.serviceCount}</td>
                <td>
                  <span className="rating">★ {provider.rating}</span>
                </td>
                <td>
                  <span className={`status-badge ${provider.status}`}>
                    {provider.status}
                  </span>
                </td>
                <td>{new Date(provider.joinedDate).toLocaleDateString()}</td>
                <td>
                  <div className="action-buttons">
                    {provider.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleApprove(provider.id)}
                          className="action-btn approve"
                          title="Approve"
                        >
                          <FaCheckCircle />
                        </button>
                        <button
                          onClick={() =>
                            handleReject(provider.id, "Not verified")
                          }
                          className="action-btn reject"
                          title="Reject"
                        >
                          <FaBan />
                        </button>
                      </>
                    )}
                    {provider.status === "approved" && (
                      <button
                        onClick={() =>
                          handleToggleSuspend(provider.id, provider.suspended)
                        }
                        className={`action-btn ${provider.suspended ? "unsuspend" : "suspend"}`}
                        title={provider.suspended ? "Unsuspend" : "Suspend"}
                      >
                        <FaToggleOn />
                      </button>
                    )}
                    <button className="action-btn edit" title="Edit">
                      <FaEdit />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination">
          <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>
            Previous
          </button>
          <span>Page {currentPage}</span>
          <button onClick={() => setCurrentPage((p) => p + 1)}>Next</button>
        </div>
      </div>
    </div>
  );
};

export default ProviderManagement;
