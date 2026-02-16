import React from 'react';

// Application constants
// Use these throughout the app instead of hardcoding values

// Booking Status
export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  DISPUTED: 'disputed',
};

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};

// Service Categories
export const SERVICE_CATEGORIES = {
  ACCOMMODATION: 'accommodation',
  TRANSPORT: 'transport',
  TOURS: 'tours',
  DINING: 'dining',
  ACTIVITIES: 'activities',
  PACKAGES: 'packages',
};

// Rating Scale
export const RATING_SCALE = {
  1: 'Very Poor',
  2: 'Poor',
  3: 'Average',
  4: 'Good',
  5: 'Excellent',
};

// Dispute Status
export const DISPUTE_STATUS = {
  OPEN: 'open',
  IN_REVIEW: 'in_review',
  RESOLVED: 'resolved',
  CLOSED: 'closed',
  APPEALED: 'appealed',
};

// User Types
export const USER_TYPES = {
  CUSTOMER: 'customer',
  PROVIDER: 'provider',
  ADMIN: 'admin',
};

// Error Codes
export const ERROR_CODES = {
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  ACCOUNT_NOT_FOUND: 'ACCOUNT_NOT_FOUND',
  SESSION_EXPIRED: 'SESSION_EXPIRED',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  SERVER_ERROR: 'SERVER_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  BOOKING_CANCELLED: 'BOOKING_CANCELLED',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  SIGNUP_SUCCESS: 'Account created successfully!',
  BOOKING_SUCCESS: 'Booking confirmed!',
  PAYMENT_SUCCESS: 'Payment successful!',
  PROFILE_UPDATE_SUCCESS: 'Profile updated successfully!',
  REVIEW_SUBMITTED: 'Thank you for your review!',
};

// Validation Regex
export const VALIDATION_REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[0-9]{10}$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  URL: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
};

export default {
  BOOKING_STATUS,
  PAYMENT_STATUS,
  SERVICE_CATEGORIES,
  RATING_SCALE,
  DISPUTE_STATUS,
  USER_TYPES,
  ERROR_CODES,
  SUCCESS_MESSAGES,
  VALIDATION_REGEX,
};
