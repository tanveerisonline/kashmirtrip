// Dispute Detail Component
// View detailed dispute information and chat with admin

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaChevronRight, FaPaperclip, FaComment } from "react-icons/fa";
import disputeService from "../../services/disputeService";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Disputes.css";

const DisputeDetail = () => {
  const { disputeId } = useParams();
  const [dispute, setDispute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    const fetchDispute = async () => {
      try {
        const data = await disputeService.getDisputeDetail(disputeId);
        setDispute(data.dispute);
        setMessages(data.messages || []);
      } catch (error) {
        console.error("Failed to fetch dispute:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDispute();
  }, [disputeId]);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      const response = await disputeService.addDisputeMessage(
        disputeId,
        newMessage
      );
      setMessages((prev) => [...prev, response.message]);
      setNewMessage("");
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (!dispute) return <div>Dispute not found</div>;

  return (
    <div className="dispute-detail-page">
      <div className="container">
        <div className="dispute-detail-layout">
          {/* Left - Dispute Info */}
          <div className="dispute-detail-main">
            {/* Header */}
            <div className="detail-header">
              <h1>{dispute.title}</h1>
              <span className={`status-badge ${dispute.status}`}>
                {dispute.status.toUpperCase()}
              </span>
            </div>

            {/* Basic Info */}
            <div className="detail-section">
              <h3>Dispute Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <span className="label">Dispute ID</span>
                  <span className="value">{dispute.id}</span>
                </div>
                <div className="info-item">
                  <span className="label">Booking ID</span>
                  <span className="value">{dispute.bookingId}</span>
                </div>
                <div className="info-item">
                  <span className="label">Created</span>
                  <span className="value">
                    {new Date(dispute.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="info-item">
                  <span className="label">Last Updated</span>
                  <span className="value">
                    {new Date(dispute.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="detail-section">
              <h3>Description</h3>
              <p>{dispute.description}</p>
            </div>

            {/* Evidence */}
            {dispute.evidence && dispute.evidence.length > 0 && (
              <div className="detail-section">
                <h3>
                  <FaPaperclip /> Supporting Documents
                </h3>
                <div className="evidence-list">
                  {dispute.evidence.map((item, idx) => (
                    <a
                      key={idx}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="evidence-item"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Comments/Chat */}
            <div className="detail-section messages-section">
              <h3>
                <FaComment /> Communication
              </h3>

              <div className="messages-list">
                {messages.map((message, idx) => (
                  <div key={idx} className="message-item">
                    <p className="sender">{message.senderName}</p>
                    <p className="message-text">{message.text}</p>
                    <p className="timestamp">
                      {new Date(message.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              <div className="message-input-section">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Add a message..."
                  rows="3"
                />
                <button onClick={handleSendMessage} className="btn btn-primary">
                  Send Message
                </button>
              </div>
            </div>
          </div>

          {/* Right - Actions */}
          <aside className="dispute-actions-sidebar">
            <div className="actions-section">
              <h3>Actions</h3>

              {dispute.status === "open" && (
                <button className="btn btn-secondary btn-full">
                  Provide Evidence
                </button>
              )}

              {dispute.status === "in_review" && (
                <p className="info-text">
                  Your dispute is under review. Please be patient.
                </p>
              )}

              {dispute.status === "resolved" && (
                <button className="btn btn-primary btn-full">
                  Accept Resolution
                </button>
              )}

              <button className="btn btn-outline btn-full">
                Appeal Decision
              </button>
            </div>

            {/* Timeline */}
            <div className="timeline-section">
              <h3>Timeline</h3>
              <div className="timeline">
                <div className="timeline-item completed">
                  <p>Dispute Created</p>
                  <p className="date">
                    {new Date(dispute.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div
                  className={`timeline-item ${dispute.status !== "open" ? "completed" : ""}`}
                >
                  <p>Under Review</p>
                </div>
                <div
                  className={`timeline-item ${dispute.status === "resolved" ? "completed" : ""}`}
                >
                  <p>Resolution</p>
                </div>
                <div className="timeline-item">
                  <p>Closed</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default DisputeDetail;
