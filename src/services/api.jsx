import React from 'react';

// Centralized API client
// All HTTP requests go through this module
// Handles authentication, error handling, and request/response interceptors

import axios from 'axios';
import { ENV } from '../config/env';
import { APP_CONFIG } from '../config/appConfig';
import { ERROR_CODES } from '../utils/constants';

// Create axios instance
const API_CLIENT = axios.create({
  baseURL: ENV.API_URL,
  timeout: ENV.API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
API_CLIENT.interceptors.request.use(
  (config) => {
    // Add authentication token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Add request ID for tracking
    config.headers['X-Request-ID'] = generateRequestId();
    
    // Log request in development
    if (ENV.DEBUG_MODE) {
      console.log('API Request:', config.method.toUpperCase(), config.url);
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
API_CLIENT.interceptors.response.use(
  (response) => {
    // Log response in development
    if (ENV.DEBUG_MODE) {
      console.log('API Response:', response.status, response.config.url);
    }
    return response;
  },
  (error) => {
    // Handle different error scenarios
    const errorResponse = handleApiError(error);
    return Promise.reject(errorResponse);
  }
);

// Generate unique request ID
const generateRequestId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

};

// Handle API errors
const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;
    
    switch (status) {
      case 401:
        // Unauthorized - clear auth and redirect to login
        localStorage.removeItem('authToken');
        window.location.href = '/login';
        return { code: ERROR_CODES.SESSION_EXPIRED, message: 'Session expired' };
      
      case 403:
        return { code: ERROR_CODES.FORBIDDEN, message: 'Access forbidden' };
      
      case 404:
        return { code: ERROR_CODES.NOT_FOUND, message: 'Resource not found' };
      
      case 422:
        // Validation error
        return { code: ERROR_CODES.VALIDATION_ERROR, message: data.message || 'Validation failed', errors: data.errors };
      
      case 500:
        return { code: ERROR_CODES.SERVER_ERROR, message: 'Server error' };
      
      default:
        return { code: ERROR_CODES.SERVER_ERROR, message: data.message || 'An error occurred' };
    }
  } else if (error.request) {
    // Request made but no response
    return { code: ERROR_CODES.NETWORK_ERROR, message: 'Network error - no response' };
  } else {
    // Error in request setup
    return { code: ERROR_CODES.NETWORK_ERROR, message: error.message };
  }
};

// API Methods
export const API = {
  // GET request
  get: (endpoint, config = {}) => API_CLIENT.get(endpoint, config),
  
  // POST request
  post: (endpoint, data, config = {}) => API_CLIENT.post(endpoint, data, config),
  
  // PUT request
  put: (endpoint, data, config = {}) => API_CLIENT.put(endpoint, data, config),
  
  // PATCH request
  patch: (endpoint, data, config = {}) => API_CLIENT.patch(endpoint, data, config),
  
  // DELETE request
  delete: (endpoint, config = {}) => API_CLIENT.delete(endpoint, config),
  
  // Upload file (multipart)
  uploadFile: (endpoint, formData, config = {}) => {
    return API_CLIENT.post(endpoint, formData, {
      ...config,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default API;
