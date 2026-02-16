// Footer Component
// Main footer section

import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import ROUTES from '../../config/routes';
import './styles/Common.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>About TripKashmir</h4>
          <ul>
            <li><Link to="#about">About Us</Link></li>
            <li><Link to="#blog">Blog</Link></li>
            <li><Link to="#careers">Careers</Link></li>
            <li><Link to="#press">Press</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li><Link to="#help">Help Center</Link></li>
            <li><Link to="#contact">Contact Us</Link></li>
            <li><Link to={ROUTES.TERMS}>Terms & Conditions</Link></li>
            <li><Link to={ROUTES.PRIVACY}>Privacy Policy</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Host</h4>
          <ul>
            <li><Link to="#become-host">Become a Host</Link></li>
            <li><Link to="#host-dashboard">Host Dashboard</Link></li>
            <li><Link to="#resources">Resources</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#facebook" className="social-icon">
              <FaFacebook size={24} />
            </a>
            <a href="#twitter" className="social-icon">
              <FaTwitter size={24} />
            </a>
            <a href="#instagram" className="social-icon">
              <FaInstagram size={24} />
            </a>
            <a href="#linkedin" className="social-icon">
              <FaLinkedin size={24} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {currentYear} TripKashmir. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
