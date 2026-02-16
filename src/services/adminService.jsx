import React from 'react';

// Location: src/services/adminService.js
import api from "./api";

const adminService = {
  getDashboardStats: (period) =>
    api.get("/admin/dashboard", { params: { period } }),
  getProviders: (params) => api.get("/admin/providers", { params }),
  approveProvider: (id) => api.post(`/admin/providers/${id}/approve`),
  rejectProvider: (id, reason) =>
    api.post(`/admin/providers/${id}/reject`, { reason }),
  toggleProviderStatus: (id) => api.put(`/admin/providers/${id}/toggle`),
  getBookings: (params) => api.get("/admin/bookings", { params }),
  cancelBooking: (id) => api.post(`/admin/bookings/${id}/cancel`),
};

export default adminService;
