// Insurance Option Component
// Individual insurance option card

import React from "react";
import { FaCheck, FaStar } from "react-icons/fa";
import "./styles/Booking.css";

const InsuranceOption = ({
  type,
  price,
  coverage,
  features,
  selected,
  onSelect,
  recommended,
}) => {
  return (
    <div
      className={`insurance-option ${selected ? "selected" : ""} ${recommended ? "recommended" : ""}`}
      onClick={onSelect}
    >
      {recommended && (
        <div className="recommended-badge">
          <FaStar size={14} /> Recommended
        </div>
      )}

      <div className="option-header">
        <h4>{coverage}</h4>
        <div className="option-price">
          ₹{price}
          <span>/person</span>
        </div>
      </div>

      <ul className="option-features">
        {features.map((feature, idx) => (
          <li key={idx}>
            <FaCheck size={14} /> {feature}
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="option-select-btn"
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
      >
        {selected ? "✓ Selected" : "Select"}
      </button>
    </div>
  );
};

export default InsuranceOption;
