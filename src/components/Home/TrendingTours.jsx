// Trending Tours Component
// Shows popular tour packages

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Navigation, Pagination } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ROUTES from "../../config/routes";
import "./styles/Home.css";

SwiperCore.use([Navigation, Pagination]);

const MOCK_TOURS = [
  {
    id: 1,
    title: "Kashmir Valley Tour",
    duration: "5 days",
    price: 15000,
    image: "/assets/images/tour-1.jpg",
    rating: 4.8,
    reviews: 120,
  },
  {
    id: 2,
    title: "Gulmarg Adventure",
    duration: "3 days",
    price: 8000,
    image: "/assets/images/tour-2.jpg",
    rating: 4.7,
    reviews: 95,
  },
  {
    id: 3,
    title: "Pahalgam Trek",
    duration: "4 days",
    price: 12000,
    image: "/assets/images/tour-3.jpg",
    rating: 4.9,
    reviews: 150,
  },
  {
    id: 4,
    title: "Houseboats Experience",
    duration: "2 days",
    price: 6000,
    image: "/assets/images/tour-4.jpg",
    rating: 4.6,
    reviews: 200,
  },
];

const TrendingTours = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={20}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      breakpoints={{
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      className="tours-swiper"
    >
      {MOCK_TOURS.map((tour) => (
        <SwiperSlide key={tour.id}>
          <Link
            to={ROUTES.SERVICE_DETAIL.replace(":serviceId", tour.id)}
            className="tour-card"
          >
            <div className="tour-image">
              <img src={tour.image} alt={tour.title} />
              <span className="duration-badge">{tour.duration}</span>
            </div>
            <div className="tour-info">
              <h4>{tour.title}</h4>
              <div className="tour-rating">
                <span className="stars">★ {tour.rating}</span>
                <span className="reviews">({tour.reviews})</span>
              </div>
              <div className="tour-price">
                <span className="price">₹{tour.price.toLocaleString()}</span>
              </div>
            </div>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default TrendingTours;
