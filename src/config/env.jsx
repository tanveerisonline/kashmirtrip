// Environment configuration file
// Centralized environment variable management

const isDevelopment = import.meta.env.REACT_APP_ENVIRONMENT === 'development';
const isProduction = import.meta.env.REACT_APP_ENVIRONMENT === 'production';
const isStaging = import.meta.env.REACT_APP_ENVIRONMENT === 'staging';

export const ENV = {
  // API Configuration
  API_URL: import.meta.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  API_TIMEOUT: parseInt(import.meta.env.REACT_APP_API_TIMEOUT) || 30000,

  // Authentication
  AUTH_ENABLED: import.meta.env.REACT_APP_AUTH_ENABLED === 'true',

  // Razorpay Payment Gateway
  RAZORPAY_KEY_ID: import.meta.env.REACT_APP_RAZORPAY_KEY_ID,
  RAZORPAY_TEST_MODE: import.meta.env.REACT_APP_RAZORPAY_TEST_MODE === 'true',

  // Maps
  MAPBOX_TOKEN: import.meta.env.REACT_APP_MAPBOX_ACCESS_TOKEN,
  GOOGLE_MAPS_API_KEY: import.meta.env.REACT_APP_GOOGLE_MAPS_API_KEY,

  // Environment Flags
  IS_DEVELOPMENT: isDevelopment,
  IS_PRODUCTION: isProduction,
  IS_STAGING: isStaging,
  DEBUG_MODE: import.meta.env.REACT_APP_DEBUG_MODE === 'true',

  // Analytics
  GOOGLE_ANALYTICS_ID: import.meta.env.REACT_APP_GOOGLE_ANALYTICS_ID,

  // Socket.IO
  SOCKET_URL: import.meta.env.REACT_APP_SOCKET_URL || 'http://localhost:5000',
};

// Log env in development
if (isDevelopment && ENV.DEBUG_MODE) {
  console.log('Environment Config:', ENV);
}

export default ENV;
