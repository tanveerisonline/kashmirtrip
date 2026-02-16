// Disputes Page Component
// View and manage disputes

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { FaFilter, FaPlus, FaChevronRight } from "react-icons/fa";
import ROUTES from "../../config/routes";
import disputeService from "../../services/disputeService";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Disputes.css";

const DisputePage = () => {
  const user = useSelector((state) => state.auth.user);
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all"); // all, open, resolved, closed

  useEffect(() => {
    const fetchDisputes = async () => {
      try {
        const data = await disputeService.getDisputes({ status: filterStatus });
        setDisputes(data.disputes);
      } catch (error) {
        console.error("Failed to fetch disputes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDisputes();
  }, [filterStatus]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="disputes-page">
      <div className="container">
        <div className="disputes-header">
          <h1>My Disputes</h1>
          {user?.role === "customer" && (
            <button className="btn btn-primary">
              <FaPlus /> Raise Dispute
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="disputes-filters">
          <div className="filter-group">
            <FaFilter />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Disputes</option>
              <option value="open">Open</option>
              <option value="in_review">In Review</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>

        {/* Disputes List */}
        {disputes.length === 0 ? (
          <div className="empty-state">
            <p>No disputes found</p>
          </div>
        ) : (
          <div className="disputes-list">
            {disputes.map((dispute) => (
              <div key={dispute.id} className="dispute-item">
                <div className="dispute-info">
                  <h3>{dispute.title}</h3>
                  <p className="dispute-id">Dispute #{dispute.id}</p>
                  <p className="dispute-desc">{dispute.description}</p>
                </div>

                <div className="dispute-meta">
                  <span className={`status-badge ${dispute.status}`}>
                    {dispute.status.toUpperCase()}
                  </span>
                  <p className="created-date">
                    Created {new Date(dispute.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <button className="view-btn">
                  View <FaChevronRight />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DisputePage;
