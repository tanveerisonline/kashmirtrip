import React from 'react';

// Authentication service
// Handles login, signup, password reset, email verification

import { API } from './api';

const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  LOGOUT: '/auth/logout',
  VERIFY_EMAIL: '/auth/verify-email',
  RESEND_OTP: '/auth/resend-otp',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  REFRESH_TOKEN: '/auth/refresh-token',
  GET_PROFILE: '/auth/profile',
  UPDATE_PROFILE: '/auth/profile',
};

export const authService = {
  // Customer Login
  login: async (email, password) => {
    try {
      const response = await API.post(AUTH_ENDPOINTS.LOGIN, { email, password });
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Customer Signup
  signup: async (userData) => {
    try {
      const response = await API.post(AUTH_ENDPOINTS.SIGNUP, userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Logout
  logout: async () => {
    try {
      await API.post(AUTH_ENDPOINTS.LOGOUT, {});
      localStorage.removeItem('authToken');
      localStorage.removeItem('userProfile');
    } catch (error) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userProfile');
      throw error;
    }
  },
  
  // Verify Email with OTP
  verifyEmail: async (email, otp) => {
    try {
      const response = await API.post(AUTH_ENDPOINTS.VERIFY_EMAIL, { email, otp });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Resend OTP
  resendOTP: async (email) => {
    try {
      const response = await API.post(AUTH_ENDPOINTS.RESEND_OTP, { email });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Forgot Password (send reset link)
  forgotPassword: async (email) => {
    try {
      const response = await API.post(AUTH_ENDPOINTS.FORGOT_PASSWORD, { email });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Reset Password with token
  resetPassword: async (token, newPassword, confirmPassword) => {
    try {
      const response = await API.post(AUTH_ENDPOINTS.RESET_PASSWORD, {
        token,
        newPassword,
        confirmPassword,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Refresh Auth Token
  refreshToken: async () => {
    try {
      const response = await API.post(AUTH_ENDPOINTS.REFRESH_TOKEN, {});
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Get Current User Profile
  getProfile: async () => {
    try {
      const response = await API.get(AUTH_ENDPOINTS.GET_PROFILE);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Update Current User Profile
  updateProfile: async (profileData) => {
    try {
      const response = await API.put(AUTH_ENDPOINTS.UPDATE_PROFILE, profileData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('authToken');
  },
  
  // Get stored auth token
  getAuthToken: () => {
    return localStorage.getItem('authToken');
  },
};

export default authService;
