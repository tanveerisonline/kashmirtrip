// Loading Spinner Component

import React from 'react';
import './styles/Common.css';

const LoadingSpinner = ({ fullScreen = false, size = 'medium' }) => {
  if (fullScreen) {
    return (
      <div className="loading-fullscreen">
        <div className={`spinner spinner-${size}`} />
      </div>
    );
  }
  
  return <div className={`spinner spinner-${size}`} />;
};

export default LoadingSpinner;
