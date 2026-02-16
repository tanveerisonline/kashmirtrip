// List View Component
// Displays search results as a list

import React from "react";
import { Link } from "react-router-dom";
import { FaStar, FaMapMarkerAlt, FaUsers, FaClock } from "react-icons/fa";
import ROUTES from "../../config/routes";
import ServiceCard from "./ServiceCard";
import "./styles/Search.css";

const ListView = ({ services }) => {
  return (
    <div className="list-view">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
};

export default ListView;
