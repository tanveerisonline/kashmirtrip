// Search Bar Component
// Reusable search input component

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaCalendar, FaUsers, FaSearch } from "react-icons/fa";
import ROUTES from "../../config/routes";
import "./styles/Search.css";

const SearchBar = ({ initialValues = {} }) => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    location: initialValues.location || "",
    checkIn: initialValues.checkIn || "",
    checkOut: initialValues.checkOut || "",
    guests: initialValues.guests || 1,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      location: searchData.location,
      checkIn: searchData.checkIn || "",
      checkOut: searchData.checkOut || "",
      guests: searchData.guests,
    });
    navigate(`${ROUTES.SEARCH}?${params.toString()}`);
  };

  return (
    <form className="search-bar-form" onSubmit={handleSearch}>
      <div className="search-input-group">
        <FaMapMarkerAlt className="input-icon" />
        <input
          type="text"
          name="location"
          placeholder="Where are you going?"
          value={searchData.location}
          onChange={handleChange}
          required
        />
      </div>

      <div className="search-input-group">
        <FaCalendar className="input-icon" />
        <input
          type="date"
          name="checkIn"
          value={searchData.checkIn}
          onChange={handleChange}
        />
      </div>

      <div className="search-input-group">
        <FaCalendar className="input-icon" />
        <input
          type="date"
          name="checkOut"
          value={searchData.checkOut}
          onChange={handleChange}
        />
      </div>

      <div className="search-input-group">
        <FaUsers className="input-icon" />
        <select name="guests" value={searchData.guests} onChange={handleChange}>
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <option key={num} value={num}>
              {num} Guest{num > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn btn-secondary">
        <FaSearch /> Search
      </button>
    </form>
  );
};

export default SearchBar;
