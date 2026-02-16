import React from 'react';

// Route configuration file
// Centralized route management

export const ROUTES = {
  // Public Routes
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  VERIFY_EMAIL: '/verify-email',
  TERMS: '/terms-and-conditions',
  PRIVACY: '/privacy-policy',
  
  // Search & Browse
  SEARCH: '/search',
  SERVICE_DETAIL: '/service/:serviceId',
  PROVIDER_PROFILE: '/provider/:providerId',
  
  // Booking Flow
  BOOKING: '/booking/:serviceId',
  BOOKING_CONFIRMATION: '/booking/confirmation/:bookingId',
  PAYMENT: '/payment/:bookingId',
  
  // User Profile (Protected)
  PROFILE: '/profile',
  EDIT_PROFILE: '/profile/edit',
  BOOKING_HISTORY: '/bookings',
  BOOKING_DETAIL: '/bookings/:bookingId',
  SAVED_SERVICES: '/saved',
  REVIEWS: '/my-reviews',
  SETTINGS: '/settings',
  
  // Messages (Protected)
  MESSAGES: '/messages',
  CHAT: '/messages/:chatId',
  
  // Disputes (Protected)
  DISPUTES: '/disputes',
  DISPUTE_DETAIL: '/disputes/:disputeId',
  RAISE_DISPUTE: '/disputes/raise/:bookingId',
  
  // Referrals (Protected)
  REFERRAL: '/referral',
  
  // Admin (Protected)
  ADMIN_DASHBOARD: '/admin',
  ADMIN_PROVIDERS: '/admin/providers',
  ADMIN_BOOKINGS: '/admin/bookings',
  ADMIN_DISPUTES: '/admin/disputes',
  ADMIN_USERS: '/admin/users',
  ADMIN_ANALYTICS: '/admin/analytics',
  
  // Error Pages
  NOT_FOUND: '/404',
  SERVER_ERROR: '/500',
};

export default ROUTES;
