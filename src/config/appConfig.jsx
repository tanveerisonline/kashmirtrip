import React from 'react';

// Application configuration
// Contains app-wide settings

export const APP_CONFIG = {
  // App Info
  APP_NAME: 'TripKashmir',
  APP_VERSION: '1.0.0',
  COMPANY_NAME: 'TripKashmir Inc.',
  
  // Pagination
  ITEMS_PER_PAGE: 12,
  INFINITE_SCROLL_THRESHOLD: 3,
  
  // Search
  SEARCH_DEBOUNCE_MS: 300,
  SEARCH_MIN_CHARS: 2,
  SEARCH_MAX_RESULTS: 100,
  
  // Booking
  BOOKING_TIMEOUT_MINUTES: 15,
  ESCROW_RELEASE_HOURS: 48,
  
  // Insurance
  INSURANCE_OPTIONS: [
    { id: 'basic', name: 'Basic', price: 99, coverage: 'Basic' },
    { id: 'standard', name: 'Standard', price: 199, coverage: 'Standard' },
    { id: 'premium', name: 'Premium', price: 399, coverage: 'Premium' },
  ],
  
  // Currency
  CURRENCY_SYMBOL: '₹',
  CURRENCY_CODE: 'INR',
  
  // Locations
  DEFAULT_LOCATION: { lat: 34.0837, lng: 74.7973 }, // Srinagar
  MAP_ZOOM_LEVEL: 12,
  
  // Contact
  SUPPORT_EMAIL: 'support@tripkashmir.in',
  SUPPORT_PHONE: '1800-TRIPKASHMIR',
  
  // Feature Flags
  FEATURES: {
    REAL_TIME_TRACKING: true,
    VIDEO_CALLS: false,
    INSURANCE: true,
    CORPORATE_BOOKING: false,
    LOYALTY_PROGRAM: false,
  },
  
  // Review Settings
  MIN_REVIEW_LENGTH: 10,
  MAX_REVIEW_LENGTH: 500,
  MIN_RATING: 1,
  MAX_RATING: 5,
  
  // Message Settings
  MAX_MESSAGE_LENGTH: 2000,
  MAX_FILE_SIZE_MB: 5,
  
  // Session
  SESSION_TIMEOUT_MINUTES: 30,
  REMEMBER_ME_DAYS: 30,
  
  // API Retry
  API_RETRY_ATTEMPTS: 3,
  API_RETRY_DELAY_MS: 1000,
};

export default APP_CONFIG;
