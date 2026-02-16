// User Profile Page Component
// Main profile dashboard with tabs

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { FaUser, FaHistory, FaBookmark, FaStar, FaCog, FaSignOutAlt } from 'react-icons/fa';
import ROUTES from '../../config/routes';
import { logout } from '../../redux/slices/authSlice';
import userService from '../../services/userService';
import LoadingSpinner from '../Common/LoadingSpinner';
import EditProfile from './EditProfile';
import BookingHistory from './BookingHistory';
import SavedServices from './SavedServices';
import Reviews from './Reviews';
import Settings from './Settings';
import './styles/Profile.css';

const ProfilePage = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState(null);
  
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const data = await userService.getProfile();
        setProfileData(data);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProfileData();
  }, []);
  
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      dispatch(logout());
      window.location.href = ROUTES.HOME;
    }
  };
  
  if (loading) return <LoadingSpinner fullScreen />;
  
  return (
    <div className="profile-page">
      <div className="container">
        {/* Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            <img src={user?.avatar || '/assets/images/default-avatar.png'} alt={user?.name} />
            <button className="change-avatar-btn">Change Photo</button>
          </div>
          
          <div className="profile-header-info">
            <h1>{user?.name}</h1>
            <p className="member-since">Member since {new Date(user?.createdAt).getFullYear()}</p>
            <div className="profile-status">
              {user?.verified && <span className="badge verified">✓ Verified</span>}
              {user?.superHost && <span className="badge superhost">⭐ Superhost</span>}
            </div>
            <p className="profile-bio">{user?.bio || 'No bio added yet'}</p>
          </div>
          
          <div className="profile-actions">
            <button
              onClick={() => setActiveTab('settings')}
              className="btn btn-secondary"
              title="Settings"
            >
              <FaCog /> Settings
            </button>
            <button
              onClick={handleLogout}
              className="btn btn-outline"
              title="Logout"
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>
        
        {/* Tabs Navigation */}
        <nav className="profile-tabs">
          <button
            className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <FaUser /> Profile
          </button>
          <button
            className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            <FaHistory /> Bookings
          </button>
          <button
            className={`tab ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => setActiveTab('saved')}
          >
            <FaBookmark /> Saved
          </button>
          <button
            className={`tab ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            <FaStar /> Reviews
          </button>
        </nav>
        
        {/* Tab Content */}
        <div className="profile-content">
          {activeTab === 'overview' && (
            <EditProfile user={user} onSave={() => setActiveTab('overview')} />
          )}
          
          {activeTab === 'bookings' && (
            <BookingHistory />
          )}
          
          {activeTab === 'saved' && (
            <SavedServices />
          )}
          
          {activeTab === 'reviews' && (
            <Reviews />
          )}
          
          {activeTab === 'settings' && (
            <Settings user={user} onLogout={handleLogout} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
