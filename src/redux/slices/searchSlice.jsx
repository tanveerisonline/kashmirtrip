import React from 'react';

// Search Redux slice
// Manages search filters and results

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchQuery: '',
  filters: {
    category: null,
    priceRange: [0, 50000],
    rating: 0,
    location: null,
    dates: null,
    languages: [],
  },
  results: [],
  totalCount: 0,
  loading: false,
  error: null,
  availableFilters: null,
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    // Set search query
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    
    // Update filters
    updateFilters: (state, action) => {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
    },
    
    // Reset filters
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
    
    // Set search results
    setResults: (state, action) => {
      state.results = action.payload.results;
      state.totalCount = action.payload.totalCount;
    },
    
    // Set available filters
    setAvailableFilters: (state, action) => {
      state.availableFilters = action.payload;
    },
    
    // Set loading
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    // Set error
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setSearchQuery,
  updateFilters,
  resetFilters,
  setResults,
  setAvailableFilters,
  setLoading,
  setError,
} = searchSlice.actions;

export default searchSlice.reducer;
