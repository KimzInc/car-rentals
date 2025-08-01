import React from "react";
import "../styles/carCard.css";

const CarCard = ({ car }) => {
  return (
    <div className="car-card">
      {car.featured && <span className="featured-badge">Featured</span>}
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
};

export default CarCard;
