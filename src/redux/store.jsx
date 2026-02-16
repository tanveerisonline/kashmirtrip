import React from 'react';

// Redux store configuration
// Combines all slices and middleware

import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import bookingSlice from './slices/bookingSlice';
import searchSlice from './slices/searchSlice';
import userSlice from './slices/userSlice';
import notificationSlice from './slices/notificationSlice';
import uiSlice from './slices/uiSlice';

// Create Redux store
export const store = configureStore({
  reducer: {
    auth: authSlice,
    booking: bookingSlice,
    search: searchSlice,
    user: userSlice,
    notifications: notificationSlice,
    ui: uiSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['booking/setBookingData'],
      },
    }),
});

export default store;
