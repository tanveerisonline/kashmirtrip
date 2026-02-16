// Home Page Component
// Main landing page with hero, featured listings, etc.

import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ROUTES from "../../config/routes";
import HeroSection from "./HeroSection";
import FeaturedListings from "./FeaturedListings";
import TrendingTours from "./TrendingTours";
import SeasonalOffers from "./SeasonalOffers";
import TestimonialSection from "./TestimonialSection";
import LoadingSpinner from "../Common/LoadingSpinner";
import "./styles/Home.css";

const HomePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState({
    location: "Srinagar",
    checkIn: null,
    checkOut: null,
    guests: 1,
  });

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams({
      location: searchParams.location,
      checkIn: searchParams.checkIn || "",
      checkOut: searchParams.checkOut || "",
      guests: searchParams.guests,
    });
    navigate(`${ROUTES.SEARCH}?${params.toString()}`);
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <HeroSection onSearch={handleSearch} />

      {/* Featured Listings */}
      <section className="featured-section">
        <div className="container">
          <h2>Featured Destinations</h2>
          <FeaturedListings />
        </div>
      </section>

      {/* Trending Tours */}
      <section className="trending-section">
        <div className="container">
          <h2>Trending Tours</h2>
          <TrendingTours />
        </div>
      </section>

      {/* Seasonal Offers */}
      <section className="seasonal-section">
        <div className="container">
          <h2>Seasonal Offers</h2>
          <SeasonalOffers />
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonial-section">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <TestimonialSection />
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Explore Kashmir?</h2>
          <p>Join thousands of travelers discovering the beauty of Kashmir</p>
          <Link to={ROUTES.SEARCH} className="btn btn-primary btn-large">
            Start Exploring
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
