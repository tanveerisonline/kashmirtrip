import React from 'react';

// Location: src/services/userService.js
import api from "./api";

const userService = {
  getProfile: () => api.get("/users/profile"),
  updateProfile: (data) => api.put("/users/profile", data),
  getMyReviews: () => api.get("/users/reviews"),
  changePassword: (current, newPassword) =>
    api.post("/users/change-password", { current, newPassword }),
  updateNotifications: (settings) =>
    api.put("/users/notification-settings", settings),
};

export default userService;
