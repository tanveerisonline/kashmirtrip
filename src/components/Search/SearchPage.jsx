// Search Page Component
// Main search results page with filters and map view

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaMapMarkerAlt, FaThLarge, FaMap } from 'react-icons/fa';
import ROUTES from '../../config/routes';
import { setResults, setLoading, updateFilters } from '../../redux/slices/searchSlice';
import searchService from '../../services/searchService';
import FilterPanel from './FilterPanel';
import ListView from './ListView';
import MapView from './MapView';
import SearchBar from './SearchBar';
import LoadingSpinner from '../Common/LoadingSpinner';
import { useInfiniteScroll } from '../../hooks';
import './styles/Search.css';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const results = useSelector((state) => state.search.results);
  const filters = useSelector((state) => state.search.filters);
  const loading = useSelector((state) => state.search.loading);
  
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
  const [sortBy, setSortBy] = useState('popular'); // popular, price-asc, price-desc, rating
  
  // Get search params
  const location = searchParams.get('location') || 'Srinagar';
  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = searchParams.get('guests') || 1;
  
  // Fetch search results
  useEffect(() => {
    const fetchResults = async () => {
      dispatch(setLoading(true));
      try {
        const searchParams = {
          location,
          checkIn,
          checkOut,
          guests,
          ...filters,
          sortBy,
        };
        
        const response = await searchService.searchServices(searchParams);
        dispatch(setResults({
          results: response.results || [],
          totalCount: response.totalCount || 0,
        }));
      } catch (error) {
        console.error('Search failed:', error);
        dispatch(setResults({ results: [], totalCount: 0 }));
      } finally {
        dispatch(setLoading(false));
      }
    };
    
    fetchResults();
  }, [location, checkIn, checkOut, guests, filters, sortBy, dispatch]);
  
  const handleFilterChange = (newFilters) => {
    dispatch(updateFilters(newFilters));
  };
  
  return (
    <div className="search-page">
      {/* Search Bar */}
      <div className="search-page-header">
        <div className="container">
          <SearchBar initialValues={{ location, checkIn, checkOut, guests }} />
        </div>
      </div>
      
      <div className="search-page-content">
        <div className="container">
          {/* Main Content */}
          <div className="search-layout">
            {/* Left Sidebar - Filters */}
            <aside className="search-sidebar">
              <FilterPanel 
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            </aside>
            
            {/* Right Content - Results */}
            <main className="search-results">
              {/* Results Header */}
              <div className="results-header">
                <div className="results-info">
                  <h2>
                    {location} - {results.length} results found
                  </h2>
                  <p className="results-subtitle">
                    {checkIn && checkOut && `${checkIn} to ${checkOut}`} • {guests} guests
                  </p>
                </div>
                
                {/* View Mode & Sort */}
                <div className="results-controls">
                  <div className="view-toggle">
                    <button
                      className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                      onClick={() => setViewMode('list')}
                      title="List View"
                    >
                      <FaThLarge size={18} />
                    </button>
                    <button
                      className={`view-btn ${viewMode === 'map' ? 'active' : ''}`}
                      onClick={() => setViewMode('map')}
                      title="Map View"
                    >
                      <FaMap size={18} />
                    </button>
                  </div>
                  
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="sort-select"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
              
              {/* Results Display */}
              {loading ? (
                <LoadingSpinner />
              ) : results.length === 0 ? (
                <div className="no-results">
                  <p>No services found for your search criteria</p>
                  <button className="btn btn-primary">Try different filters</button>
                </div>
              ) : viewMode === 'list' ? (
                <ListView services={results} />
              ) : (
                <MapView services={results} />
              )}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
