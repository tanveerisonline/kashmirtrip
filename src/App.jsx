// Main App component
// Sets up routing and main layout

import React, { useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ROUTES from "./config/routes";

// Common Components
import Header from "./components/Common/Header";
import Footer from "./components/Common/Footer";
import ErrorBoundary from "./components/Common/ErrorBoundary";

// Pages
import LandingPage from "./pages/LandingPage";
import HomePage from "./components/Home/HomePage";
import SearchPage from "./components/Search/SearchPage";
import ServiceDetailPage from "./components/ServiceDetail/ServiceDetailPage";
import BookingPage from "./components/Booking/BookingPage";
import LoginPage from "./components/Auth/LoginPage";
import SignupPage from "./components/Auth/SignupPage";
import ProfilePage from "./components/UserProfile/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return isAuthenticated ? children : <Navigate to={ROUTES.LOGIN} />;
};

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    // Initialize app - check if user is logged in
    const token = localStorage.getItem("authToken");
    if (token) {
      // Dispatch action to restore auth state
      // TODO: Add dispatch action
    }
  }, [dispatch]);

  return (
    <ErrorBoundary>
      <div className="app">
        <Header />

        <main className="app-main">
          <Routes>
            {/* Public Routes */}
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.SIGNUP} element={<SignupPage />} />
            <Route path={ROUTES.SEARCH} element={<SearchPage />} />
            <Route
              path={ROUTES.SERVICE_DETAIL}
              element={<ServiceDetailPage />}
            />

            {/* Protected Routes */}
            <Route
              path={ROUTES.BOOKING}
              element={
                <ProtectedRoute>
                  <BookingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path={ROUTES.PROFILE}
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />

            {/* 404 Not Found */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </ErrorBoundary>
  );
}

export default App;
