// Application entry point
// Initializes React app, Redux store, and providers

import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider as ReduxProvider } from 'react-redux';
import store from './redux/store';
import { NotificationProvider } from './context/NotificationContext';
import App from './App';
import './styles/global.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <ReduxProvider store={store}>
      <NotificationProvider>
        <App />
      </NotificationProvider>
    </ReduxProvider>
  </React.StrictMode>
);
