// Header Component
// Main navigation header

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FaBars, FaTimes, FaUser, FaBell } from 'react-icons/fa';
import ROUTES from '../../config/routes';
import { toggleSidebar } from '../../redux/slices/uiSlice';
import { logout } from '../../redux/slices/authSlice';
import './styles/Common.css';

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const user = useSelector((state) => state.auth.user);
  const unreadCount = useSelector((state) => state.notifications.unreadCount);
  
  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.HOME);
  };
  
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <Link to={ROUTES.HOME} className="header-logo">
          TripKashmir
        </Link>
        
        {/* Search Bar */}
        <div className="header-search">
          <input type="text" placeholder="Search services..." />
        </div>
        
        {/* Navigation */}
        <nav className="header-nav">
          {isAuthenticated ? (
            <>
              <Link to={ROUTES.MESSAGES} className="nav-icon">
                <FaBell size={20} />
                {unreadCount > 0 && (
                  <span className="notification-badge">{unreadCount}</span>
                )}
              </Link>
              <Link to={ROUTES.PROFILE} className="nav-icon">
                <FaUser size={20} />
              </Link>
              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to={ROUTES.LOGIN} className="btn-link">
                Login
              </Link>
              <Link to={ROUTES.SIGNUP} className="btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </nav>
        
        {/* Mobile Menu Toggle */}
        <button
          className="mobile-menu-toggle"
          onClick={() => dispatch(toggleSidebar())}
        >
          <FaBars size={24} />
        </button>
      </div>
    </header>
  );
};

export default Header;
