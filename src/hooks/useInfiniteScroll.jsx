import React from 'react';

// Custom infinite scroll hook
// Handles pagination and lazy loading

import { useState, useCallback, useRef, useEffect } from 'react';

export const useInfiniteScroll = (fetchFunction, initialData = []) => {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [error, setError] = useState(null);
  const observerTarget = useRef(null);
  
  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    
    try {
      setLoading(true);
      const result = await fetchFunction(page);
      
      if (result.data.length < 12) {
        setHasMore(false);
      }
      
      setData((prev) => [...prev, ...result.data]);
      setPage((prev) => prev + 1);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [page, loading, hasMore, fetchFunction]);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.isIntersecting && hasMore && !loading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );
    
    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }
    
    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [loadMore, hasMore, loading]);
  
  const reset = () => {
    setData(initialData);
    setPage(1);
    setHasMore(true);
    setLoading(false);
    setError(null);
  };
  
  return {
    data,
    loading,
    hasMore,
    error,
    observerTarget,
    reset,
    loadMore,
  };
};

export default useInfiniteScroll;
