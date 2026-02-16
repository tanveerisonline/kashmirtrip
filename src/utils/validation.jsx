import React from 'react';

// Validation utilities
// Centralized validation functions for forms and data

import { VALIDATION_REGEX } from './constants';

// Email Validation
export const validateEmail = (email) => {
  return VALIDATION_REGEX.EMAIL.test(email);
};

// Phone Validation
export const validatePhone = (phone) => {
  return VALIDATION_REGEX.PHONE.test(phone.replace(/\D/g, ''));
};

// Password Validation
export const validatePassword = (password) => {
  return VALIDATION_REGEX.PASSWORD.test(password);
};

// Password Requirements
export const getPasswordRequirements = (password) => {
  return {
    hasMinLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecialChar: /[@$!%*?&]/.test(password),
  };
};

// URL Validation
export const validateURL = (url) => {
  return VALIDATION_REGEX.URL.test(url);
};

// Name Validation
export const validateName = (name) => {
  return name && name.trim().length >= 2 && name.trim().length <= 50;
};

// Date Validation
export const validateDate = (date) => {
  return !isNaN(new Date(date).getTime());
};

// Date Range Validation
export const validateDateRange = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return start < end;
};

// Number Range Validation
export const validateNumberRange = (value, min, max) => {
  const num = parseFloat(value);
  return !isNaN(num) && num >= min && num <= max;
};

// File Type Validation
export const validateFileType = (file, allowedTypes) => {
  return allowedTypes.includes(file.type);
};

// File Size Validation (in MB)
export const validateFileSize = (file, maxSizeMB) => {
  const fileSizeMB = file.size / (1024 * 1024);
  return fileSizeMB <= maxSizeMB;
};

// Required Field Validation
export const validateRequired = (value) => {
  if (typeof value === 'string') {
    return value && value.trim().length > 0;
  }
  return value !== null && value !== undefined;
};

// Minimum Length Validation
export const validateMinLength = (value, minLength) => {
  return value && value.length >= minLength;
};

// Maximum Length Validation
export const validateMaxLength = (value, maxLength) => {
  return value && value.length <= maxLength;
};

// Match Fields (e.g., password confirmation)
export const validateFieldMatch = (field1, field2) => {
  return field1 === field2;
};

export default {
  validateEmail,
  validatePhone,
  validatePassword,
  getPasswordRequirements,
  validateURL,
  validateName,
  validateDate,
  validateDateRange,
  validateNumberRange,
  validateFileType,
  validateFileSize,
  validateRequired,
  validateMinLength,
  validateMaxLength,
  validateFieldMatch,
};
