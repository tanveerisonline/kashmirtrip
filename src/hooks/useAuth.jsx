import React from 'react';

// Custom authentication hook
// Provides easy access to auth state and actions

import { useDispatch, useSelector } from 'react-redux';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  setUser,
} from '../redux/slices/authSlice';
import authService from '../services/authService';

export const useAuth = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  
  const login = async (email, password) => {
    try {
      dispatch(loginStart());
      const data = await authService.login(email, password);
      dispatch(loginSuccess({
        user: data.user,
        token: data.token,
      }));
      return data;
    } catch (error) {
      dispatch(loginFailure(error.message));
      throw error;
    }
  };
  
  const signup = async (userData) => {
    try {
      const data = await authService.signup(userData);
      return data;
    } catch (error) {
      throw error;
    }
  };
  
  const handleLogout = async () => {
    try {
      await authService.logout();
      dispatch(logout());
    } catch (error) {
      dispatch(logout());
      throw error;
    }
  };
  
  const updateUserProfile = (userData) => {
    dispatch(setUser(userData));
  };
  
  return {
    isAuthenticated: auth.isAuthenticated,
    user: auth.user,
    loading: auth.loading,
    error: auth.error,
    login,
    signup,
    logout: handleLogout,
    updateUserProfile,
  };
};

export default useAuth;
