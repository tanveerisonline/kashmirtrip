import React from 'react';

// Data formatting utilities
// Format data for display in UI

import { format, formatDistanceToNow, parseISO } from 'date-fns';
import { APP_CONFIG } from '../config/appConfig';

// Format Currency
export const formatCurrency = (amount, decimals = 2) => {
  return `${APP_CONFIG.CURRENCY_SYMBOL}${parseFloat(amount).toFixed(decimals)}`;
};

// Format Date
export const formatDate = (date, formatString = 'dd MMM yyyy') => {
  try {
    return format(parseISO(date), formatString);
  } catch (error) {
    console.error('Date formatting error:', error);
    return date;
  }
};

// Format Date and Time
export const formatDateTime = (date, formatString = 'dd MMM yyyy, HH:mm') => {
  try {
    return format(parseISO(date), formatString);
  } catch (error) {
    console.error('DateTime formatting error:', error);
    return date;
  }
};

// Format Time Ago (e.g., "2 hours ago")
export const formatTimeAgo = (date) => {
  try {
    return formatDistanceToNow(parseISO(date), { addSuffix: true });
  } catch (error) {
    console.error('TimeAgo formatting error:', error);
    return date;
  }
};

// Format Phone Number
export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  return phone;
};

// Format Percentage
export const formatPercentage = (value, decimals = 1) => {
  return `${(value * 100).toFixed(decimals)}%`;
};

// Format Number with Commas
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

// Format Address
export const formatAddress = (address) => {
  if (!address) return '';
  const parts = [address.street, address.city, address.state, address.postalCode]
    .filter(Boolean);
  return parts.join(', ');
};

// Format Service Title (capitalize and truncate)
export const formatServiceTitle = (title, maxLength = 50) => {
  const formatted = title.charAt(0).toUpperCase() + title.slice(1);
  return formatted.length > maxLength 
    ? formatted.substring(0, maxLength) + '...' 
    : formatted;
};

// Format Rating
export const formatRating = (rating, maxRating = 5) => {
  return `${parseFloat(rating).toFixed(1)}/${maxRating}`;
};

// Format Distance (in km)
export const formatDistance = (km) => {
  if (km < 1) {
    return `${Math.round(km * 1000)}m`;
  }
  return `${km.toFixed(1)}km`;
};

// Truncate Text
export const truncateText = (text, maxLength = 100) => {
  return text.length > maxLength 
    ? text.substring(0, maxLength) + '...' 
    : text;
};

// Format Booking Reference
export const formatBookingReference = (bookingId) => {
  return `TRIP-${new Date().getFullYear()}-${bookingId.toUpperCase().slice(0, 6)}`;
};

export default {
  formatCurrency,
  formatDate,
  formatDateTime,
  formatTimeAgo,
  formatPhoneNumber,
  formatPercentage,
  formatNumber,
  formatAddress,
  formatServiceTitle,
  formatRating,
  formatDistance,
  truncateText,
  formatBookingReference,
};
