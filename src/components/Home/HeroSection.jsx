// Hero Section Component
// Main banner with search functionality

import React, { useState } from "react";
import { FaCalendar, FaMapMarkerAlt, FaUsers } from "react-icons/fa";
import "./styles/Home.css";

const HeroSection = ({ onSearch }) => {
  const [searchData, setSearchData] = useState({
    location: "Srinagar",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <section className="hero-section">
      <div className="hero-background">
        <img src="/assets/images/hero-bg.jpg" alt="Kashmir" />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <h1>Discover Kashmir's Beauty</h1>
        <p>Experience unforgettable journeys with verified local experts</p>

        {/* Search Bar */}
        <form className="hero-search-form" onSubmit={handleSearch}>
          <div className="search-input-group">
            <FaMapMarkerAlt className="search-icon" />
            <input
              type="text"
              name="location"
              placeholder="Where are you going?"
              value={searchData.location}
              onChange={handleInputChange}
            />
          </div>

          <div className="search-input-group">
            <FaCalendar className="search-icon" />
            <input
              type="date"
              name="checkIn"
              placeholder="Check in"
              value={searchData.checkIn}
              onChange={handleInputChange}
            />
          </div>

          <div className="search-input-group">
            <FaCalendar className="search-icon" />
            <input
              type="date"
              name="checkOut"
              placeholder="Check out"
              value={searchData.checkOut}
              onChange={handleInputChange}
            />
          </div>

          <div className="search-input-group">
            <FaUsers className="search-icon" />
            <select
              name="guests"
              value={searchData.guests}
              onChange={handleInputChange}
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num} Guest{num > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-secondary">
            Search
          </button>
        </form>
      </div>
    </section>
  );
};

export default HeroSection;
