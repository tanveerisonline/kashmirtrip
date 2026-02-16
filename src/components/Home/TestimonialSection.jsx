// Testimonial Section Component
// Shows customer reviews and testimonials

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Navigation, Pagination, Autoplay } from "swiper";
import { FaStar } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./styles/Home.css";

SwiperCore.use([Navigation, Pagination, Autoplay]);

const TESTIMONIALS = [
  {
    id: 1,
    name: "Rajesh Kumar",
    location: "Delhi",
    image: "/assets/images/testimonial-1.jpg",
    rating: 5,
    text: "Best Kashmir trip experience! The platform made booking so easy and all providers were verified and professional.",
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "Mumbai",
    image: "/assets/images/testimonial-2.jpg",
    rating: 5,
    text: "Amazing services and great customer support. Would definitely recommend to all my friends!",
  },
  {
    id: 3,
    name: "Amit Patel",
    location: "Bangalore",
    image: "/assets/images/testimonial-3.jpg",
    rating: 5,
    text: "The escrow payment system gave me peace of mind. Transparent pricing and no hidden charges.",
  },
];

const TestimonialSection = () => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 5000 }}
      breakpoints={{
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      className="testimonials-swiper"
    >
      {TESTIMONIALS.map((testimonial) => (
        <SwiperSlide key={testimonial.id}>
          <div className="testimonial-card">
            <div className="testimonial-header">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="avatar"
              />
              <div className="testimonial-meta">
                <h4>{testimonial.name}</h4>
                <p>{testimonial.location}</p>
              </div>
            </div>

            <div className="testimonial-rating">
              {[...Array(testimonial.rating)].map((_, i) => (
                <FaStar key={i} size={16} color="#ffc107" />
              ))}
            </div>

            <p className="testimonial-text">"{testimonial.text}"</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default TestimonialSection;
