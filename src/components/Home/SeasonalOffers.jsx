// Seasonal Offers Component
// Displays seasonal promotions and deals

import React from "react";
import { Link } from "react-router-dom";
import { FaTag } from "react-icons/fa";
import ROUTES from "../../config/routes";
import "./styles/Home.css";

const MOCK_OFFERS = [
  {
    id: 1,
    title: "Summer Special",
    description: "Get 30% off on all mountain tours",
    image: "/assets/images/offer-1.jpg",
    discount: "30%",
    validTill: "June 30, 2024",
  },
  {
    id: 2,
    title: "Monsoon Magic",
    description: "Experience lush greenery with special packages",
    image: "/assets/images/offer-2.jpg",
    discount: "25%",
    validTill: "July 31, 2024",
  },
  {
    id: 3,
    title: "Family Bundle",
    description: "Book for 4, get 1 free for kids",
    image: "/assets/images/offer-3.jpg",
    discount: "Free",
    validTill: "Dec 31, 2024",
  },
];

const SeasonalOffers = () => {
  return (
    <div className="offers-grid">
      {MOCK_OFFERS.map((offer) => (
        <div key={offer.id} className="offer-card">
          <div className="offer-image">
            <img src={offer.image} alt={offer.title} />
            <div className="offer-badge">
              <FaTag />
              {offer.discount}
            </div>
          </div>
          <div className="offer-content">
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
            <p className="valid-till">Valid till {offer.validTill}</p>
            <Link to={ROUTES.SEARCH} className="btn btn-secondary">
              Explore Deals
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SeasonalOffers;
