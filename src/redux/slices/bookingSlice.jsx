import React from 'react';

// Booking Redux slice
// Manages booking state

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentBooking: null,
  bookingList: [],
  bookingHistory: [],
  selectedBooking: null,
  loading: false,
  error: null,
  totalCount: 0,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    // Set current booking (during booking flow)
    setCurrentBooking: (state, action) => {
      state.currentBooking = action.payload;
    },
    
    // Update current booking
    updateCurrentBooking: (state, action) => {
      state.currentBooking = {
        ...state.currentBooking,
        ...action.payload,
      };
    },
    
    // Clear current booking
    clearCurrentBooking: (state) => {
      state.currentBooking = null;
    },
    
    // Set booking list
    setBookingList: (state, action) => {
      state.bookingList = action.payload.bookings;
      state.totalCount = action.payload.totalCount;
    },
    
    // Add booking to list
    addBooking: (state, action) => {
      state.bookingList.unshift(action.payload);
      state.totalCount += 1;
    },
    
    // Update booking in list
    updateBooking: (state, action) => {
      const index = state.bookingList.findIndex(
        (b) => b.id === action.payload.id
      );
      if (index !== -1) {
        state.bookingList[index] = action.payload;
      }
    },
    
    // Select booking for detail view
    selectBooking: (state, action) => {
      state.selectedBooking = action.payload;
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
  setCurrentBooking,
  updateCurrentBooking,
  clearCurrentBooking,
  setBookingList,
  addBooking,
  updateBooking,
  selectBooking,
  setLoading,
  setError,
} = bookingSlice.actions;

export default bookingSlice.reducer;
