// Map View Component
// Shows services on an interactive map

import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import { ENV } from '../../config/env';
import './styles/Search.css';

mapboxgl.accessToken = ENV.MAPBOX_TOKEN;

const MapView = ({ services }) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  
  useEffect(() => {
    if (!mapContainer.current) return;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [74.7973, 34.0837], // Srinagar coordinates
      zoom: 12,
    });
    
    // Add markers for each service
    services.forEach((service) => {
      const el = document.createElement('div');
      el.className = 'marker';
      el.style.backgroundImage = `url(${service.markerIcon})`;
      el.style.width = '32px';
      el.style.height = '32px';
      el.style.backgroundSize = '100%';
      
      new mapboxgl.Marker(el)
        .setLngLat([service.lng, service.lat])
        .setPopup(
          new mapboxgl.Popup({ offset: 25 }).setHTML(
            `
            <div class="map-popup">
              <h4>${service.title}</h4>
              <p>₹${service.price}</p>
              <p>${service.rating} ★</p>
            </div>
            `
          )
        )
        .addTo(map.current);
    });
    
    return () => {
      map.current?.remove();
    };
  }, [services]);
  
  return (
    <div className="map-view">
      <div ref={mapContainer} className="map-container" />
      <div className="map-sidebar">
        <h3>Service Locations</h3>
        <div className="map-services-list">
          {services.slice(0, 5).map((service) => (
            <div key={service.id} className="map-service-item">
              <img src={service.image} alt={service.title} />
              <div>
                <p className="title">{service.title}</p>
                <p className="price">₹{service.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapView;
