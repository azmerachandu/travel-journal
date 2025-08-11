import React from 'react'
import '../styles/Travel.css';

export default function TravelCard({ imageUrl, country, title, date, description }) {
  return (
    <div className="travel-card">
      <img className="travel-image" src={imageUrl} alt={title} />
      <div className="travel-details">
        <p className="travel-country">{country.toUpperCase()}</p>
        <h2 className="travel-title">{title}</h2>
        <p className="travel-date">{date}</p>
        <p className="travel-description">{description}</p>
      </div>
    </div>
  );
}