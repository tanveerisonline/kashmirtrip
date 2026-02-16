// Filter Panel Component
// Sidebar filters for search results

import React, { useState, useEffect } from 'react';
import { FaFilter, FaStar, FaLanguage, FaClock } from 'react-icons/fa';
import searchService from '../../services/searchService';
import './styles/Search.css';

const FilterPanel = ({ filters, onFilterChange }) => {
  const [availableFilters, setAvailableFilters] = useState(null);
  const [priceRange, setPriceRange] = useState([
    filters?.priceRange?.[0] ?? 0,
    filters?.priceRange?.[1] ?? 50000,
  ]);
  const [selectedRating, setSelectedRating] = useState(filters?.rating ?? 0);
  const [selectedLanguages, setSelectedLanguages] = useState(filters?.languages ?? []);
  const [selectedDuration, setSelectedDuration] = useState(filters?.duration ?? null);
  
  // Fetch available filters
  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const data = await searchService.getFilters();
        setAvailableFilters(data);
      } catch (error) {
        console.error('Failed to fetch filters:', error);
      }
    };
    
    fetchFilters();
  }, []);
  
  const handlePriceChange = (e) => {
    const [min, max] = priceRange;
    const newMax = parseFloat(e.target.value);
    if (newMax > min) {
      const newRange = [min, newMax];
      setPriceRange(newRange);
      onFilterChange({ priceRange: newRange });
    }
  };
  
  const handleRatingChange = (rating) => {
    setSelectedRating(rating);
    onFilterChange({ rating });
  };
  
  const handleLanguageChange = (language) => {
    const newLanguages = selectedLanguages.includes(language)
      ? selectedLanguages.filter((l) => l !== language)
      : [...selectedLanguages, language];
    setSelectedLanguages(newLanguages);
    onFilterChange({ languages: newLanguages });
  };
  
  const handleResetFilters = () => {
    setPriceRange([0, 50000]);
    setSelectedRating(0);
    setSelectedLanguages([]);
    setSelectedDuration(null);
    onFilterChange({
      priceRange: [0, 50000],
      rating: 0,
      languages: [],
      duration: null,
    });
  };
  
  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>Filters</h3>
        <button onClick={handleResetFilters} className="reset-btn">
          Reset
        </button>
      </div>
      
      {/* Price Filter */}
      <div className="filter-section">
        <h4>
          <FaFilter size={14} /> Price
        </h4>
        <div className="price-inputs">
          <input
            type="number"
            value={priceRange[0]}
            readOnly
            className="price-input"
            placeholder="Min"
          />
          <span>-</span>
          <input
            type="number"
            value={priceRange[1]}
            readOnly
            className="price-input"
            placeholder="Max"
          />
        </div>
        <input
          type="range"
          min="0"
          max="100000"
          value={priceRange[1]}
          onChange={handlePriceChange}
          className="price-slider"
        />
        <div className="price-labels">
          <span>₹0</span>
          <span>₹100,000+</span>
        </div>
      </div>
      
      {/* Rating Filter */}
      <div className="filter-section">
        <h4>
          <FaStar size={14} /> Rating
        </h4>
        <div className="rating-filter">
          {[5, 4, 3, 2, 1].map((rating) => (
            <label key={rating} className="rating-option">
              <input
                type="radio"
                name="rating"
                value={rating}
                checked={selectedRating === rating}
                onChange={() => handleRatingChange(rating)}
              />
              <span className="stars">
                {'★'.repeat(rating)}
                {'☆'.repeat(5 - rating)}
              </span>
              <span className="rating-label">{rating}+ Stars</span>
            </label>
          ))}
        </div>
      </div>
      
      {/* Languages Filter */}
      <div className="filter-section">
        <h4>
          <FaLanguage size={14} /> Languages
        </h4>
        <div className="language-filter">
          {['English', 'Urdu', 'Hindi', 'Arabic'].map((lang) => (
            <label key={lang} className="language-option">
              <input
                type="checkbox"
                checked={selectedLanguages.includes(lang)}
                onChange={() => handleLanguageChange(lang)}
              />
              <span>{lang}</span>
            </label>
          ))}
        </div>
      </div>
      
      {/* Duration Filter */}
      <div className="filter-section">
        <h4>
          <FaClock size={14} /> Duration
        </h4>
        <div className="duration-filter">
          {['1 day', '2-3 days', '4-7 days', '8+ days'].map((duration) => (
            <label key={duration} className="duration-option">
              <input
                type="radio"
                name="duration"
                value={duration}
                checked={selectedDuration === duration}
                onChange={() => {
                  setSelectedDuration(duration);
                  onFilterChange({ duration });
                }}
              />
              <span>{duration}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
