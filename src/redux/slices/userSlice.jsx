import React from 'react';

// User Profile Redux slice
// Manages user profile state

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  profile: null,
  savedServices: [],
  reviews: [],
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Set user profile
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
    
    // Update user profile
    updateProfile: (state, action) => {
      state.profile = {
        ...state.profile,
        ...action.payload,
      };
    },
    
    // Set saved services
    setSavedServices: (state, action) => {
      state.savedServices = action.payload;
    },
    
    // Add saved service
    addSavedService: (state, action) => {
      state.savedServices.push(action.payload);
    },
    
    // Remove saved service
    removeSavedService: (state, action) => {
      state.savedServices = state.savedServices.filter(
        (s) => s.id !== action.payload
      );
    },
    
    // Set reviews
    setReviews: (state, action) => {
      state.reviews = action.payload;
    },
    
    // Add review
    addReview: (state, action) => {
      state.reviews.push(action.payload);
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
  setProfile,
  updateProfile,
  setSavedServices,
  addSavedService,
  removeSavedService,
  setReviews,
  addReview,
  setLoading,
  setError,
} = userSlice.actions;

export default userSlice.reducer;
