import React from 'react';

// Notification Redux slice
// Manages notifications and messages

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [],
  unreadCount: 0,
  messages: [],
  unreadMessageCount: 0,
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    // Add notification
    addNotification: (state, action) => {
      state.notifications.unshift({
        id: Date.now(),
        ...action.payload,
        read: false,
      });
      if (!action.payload.read) {
        state.unreadCount += 1;
      }
    },
    
    // Mark notification as read
    markAsRead: (state, action) => {
      const notification = state.notifications.find(
        (n) => n.id === action.payload
      );
      if (notification && !notification.read) {
        notification.read = true;
        state.unreadCount -= 1;
      }
    },
    
    // Remove notification
    removeNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        (n) => n.id !== action.payload
      );
    },
    
    // Add message
    addMessage: (state, action) => {
      state.messages.push({
        id: Date.now(),
        ...action.payload,
        read: false,
      });
      if (!action.payload.read) {
        state.unreadMessageCount += 1;
      }
    },
    
    // Mark message as read
    markMessageAsRead: (state, action) => {
      const message = state.messages.find(
        (m) => m.id === action.payload
      );
      if (message && !message.read) {
        message.read = true;
        state.unreadMessageCount -= 1;
      }
    },
    
    // Set unread count
    setUnreadCount: (state, action) => {
      state.unreadCount = action.payload;
    },
  },
});

export const {
  addNotification,
  markAsRead,
  removeNotification,
  addMessage,
  markMessageAsRead,
  setUnreadCount,
} = notificationSlice.actions;

export default notificationSlice.reducer;
