import React from "react";
import "../styles/carCard.css"; // Assuming you have a CSS file for styling

export default function CarCard({ car }) {
  return (
    <div className="car-card">
      <div className="car-image">
        <img src={car.image} alt={car.model} />
      </div>
      <div className="car-details">
        <h3>
          {car.make} {car.model}
        </h3>
        <p className="car-type">{car.type}</p>
        <div className="car-features">
          <span>Seats: {car.seats}</span>
          <span>Transmission: {car.transmission}</span>
        </div>
        <div className="car-price">
          <span className="price">${car.pricePerDay}/day</span>
          <button className="rent-btn">Rent Now</button>
        </div>
      </div>
    </div>
  );
}
