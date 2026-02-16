import React from 'react';

// Custom fetch hook
// Simplifies API calls with loading and error handling

import { useState, useEffect } from 'react';
import { API } from '../services/api';

export const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await API.get(url, options);
        setData(response.data);
        setError(null);
      } catch (err) {
        setError(err);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [url, options]);
  
  const refetch = async () => {
    try {
      setLoading(true);
      const response = await API.get(url, options);
      setData(response.data);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  
  return { data, loading, error, refetch };
};

export default useFetch;
