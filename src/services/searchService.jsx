import React from 'react';

// Search service
// Handles searching and filtering services

import { API } from './api';

const SEARCH_ENDPOINTS = {
  SEARCH: '/search',
  FILTERS: '/search/filters',
  AUTOCOMPLETE: '/search/autocomplete',
  GET_SERVICE: '/services/:id',
  GET_PROVIDER: '/providers/:id',
};

export const searchService = {
  // Search services with filters
  searchServices: async (params) => {
    try {
      const response = await API.get(SEARCH_ENDPOINTS.SEARCH, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Get available filters
  getFilters: async () => {
    try {
      const response = await API.get(SEARCH_ENDPOINTS.FILTERS);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Autocomplete search
  autocomplete: async (query) => {
    try {
      const response = await API.get(SEARCH_ENDPOINTS.AUTOCOMPLETE, {
        params: { q: query }
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Get single service details
  getServiceDetail: async (serviceId) => {
    try {
      const endpoint = SEARCH_ENDPOINTS.GET_SERVICE.replace(':id', serviceId);
      const response = await API.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  // Get provider profile
  getProviderProfile: async (providerId) => {
    try {
      const endpoint = SEARCH_ENDPOINTS.GET_PROVIDER.replace(':id', providerId);
      const response = await API.get(endpoint);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default searchService;
