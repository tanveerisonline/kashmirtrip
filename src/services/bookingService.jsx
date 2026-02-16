import React from 'react';

// Booking service
// Handles booking creation, management, and history

import { API } from './api';

const BOOKING_ENDPOINTS = {
  CREATE_BOOKING: '/bookings',
  GET_BOOKINGS: '/bookings',
  GET_BOOKING: '/bookings/:id',
  CANCEL_BOOKING: '/bookings/:id/cancel',
  CONFIRM_BOOKING: '/bookings/:id/confirm',
  COMPLETE_BOOKING: '/bookings/:id/complete',
  GET_BOOKING_STATUS: '/bookings/:id/status',
};

export const bookingService = {
  // Create new booking
  createBooking: async (bookingData) => {
    try {
      const response = await API.post(BOOKING_ENDPOINTS.CREATE_BOOKING, bookingData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Get user's bookings
  getBookings: async (params = {}) => {
    try {
      const response = await API.get(BOOKING_ENDPOINTS.GET_BOOKINGS, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Get single booking details
  getBookingDetail: async (bookingId) => {
    try {
      const endpoint = BOOKING_ENDPOINTS.GET_BOOKING.replace(':id', bookingId);
      const response = await API.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Cancel booking
  cancelBooking: async (bookingId, reason = '') => {
    try {
      const endpoint = BOOKING_ENDPOINTS.CANCEL_BOOKING.replace(':id', bookingId);
      const response = await API.post(endpoint, { reason });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Confirm booking (provider action)
  confirmBooking: async (bookingId) => {
    try {
      const endpoint = BOOKING_ENDPOINTS.CONFIRM_BOOKING.replace(':id', bookingId);
      const response = await API.post(endpoint, {});
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Complete booking (provider action)
  completeBooking: async (bookingId) => {
    try {
      const endpoint = BOOKING_ENDPOINTS.COMPLETE_BOOKING.replace(':id', bookingId);
      const response = await API.post(endpoint, {});
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Get booking status
  getBookingStatus: async (bookingId) => {
    try {
      const endpoint = BOOKING_ENDPOINTS.GET_BOOKING_STATUS.replace(':id', bookingId);
      const response = await API.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default bookingService;
