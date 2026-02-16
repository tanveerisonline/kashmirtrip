import React from 'react';

// Custom geolocation hook
// Handles user location tracking and permissions

import { useState, useEffect } from 'react';
import { APP_CONFIG } from '../config/appConfig';

export const useGeolocation = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const getLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }
    
    setLoading(true);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
        setError(null);
        setLoading(false);
      },
      (error) => {
        setError(error.message);
        setLoading(false);
        // Use default location (Srinagar) if permission denied
        setLocation(APP_CONFIG.DEFAULT_LOCATION);
      }
    );
  };
  
  useEffect(() => {
    getLocation();
  }, []);
  
  return { location, loading, error, getLocation };
};

export default useGeolocation;
