import React, { useState, useCallback } from "react";
import PropTypes from "prop-types";
import RentalModal from "./RentalModal";
import "../styles/carCard.css";

const CarCard = ({ car }) => {
  const [showModal, setShowModal] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleRentClick = useCallback(() => {
    setShowModal(true);
  }, []);

  const handleRentSubmit = (rentalData) => {
    console.log("Rental submitted:", rentalData);
    setShowModal(false);
  };

  const handleImageError = (e) => {
    e.target.src = process.env.PUBLIC_URL + "/cars/default-car.jpg";
  };

  return (
    <>
      <div className="car-card">
        {car.featured && <span className="featured-badge">Featured</span>}
        <div className="car-image">
          <img
            src={process.env.PUBLIC_URL + car.image}
            alt={`${car.make} ${car.model}`}
            onLoad={() => setImageLoaded(true)}
            onError={handleImageError}
            style={{ opacity: imageLoaded ? 1 : 0 }}
            className={imageLoaded ? "loaded" : "loading"}
          />
        </div>
        <div className="car-details">
          <h3>
            {car.make} {car.model}{" "}
            <span className="car-year">({car.year})</span>
          </h3>
          <p className="car-type">{car.type}</p>
          <div className="car-features">
            <span>
              <svg className="icon" viewBox="0 0 24 24">
                <path d="M17,21V19H15V17H17V15H19V17H21V19H19V21H17M12,3C16.42,3 20,4.79 20,7C20,9.21 16.42,11 12,11C7.58,11 4,9.21 4,7C4,4.79 7.58,3 12,3M4,9C4,11.21 7.58,13 12,13C16.42,13 20,11.21 20,9V12.08L19,12C16.41,12 14.2,13.64 13.36,15.94L12,16C7.58,16 4,14.21 4,12V9M4,14C4,16.21 7.58,18 12,18H13C13,19.05 13.27,20.04 13.75,20.9L12,21C7.58,21 4,19.21 4,17V14Z" />
              </svg>
              Seats: {car.seats}
            </span>
            <span>
              <svg className="icon" viewBox="0 0 24 24">
                <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,10.5A1.5,1.5 0 0,1 13.5,12A1.5,1.5 0 0,1 12,13.5A1.5,1.5 0 0,1 10.5,12A1.5,1.5 0 0,1 12,10.5M7.5,10.5A1.5,1.5 0 0,1 9,12A1.5,1.5 0 0,1 7.5,13.5A1.5,1.5 0 0,1 6,12A1.5,1.5 0 0,1 7.5,10.5M16.5,10.5A1.5,1.5 0 0,1 18,12A1.5,1.5 0 0,1 16.5,13.5A1.5,1.5 0 0,1 15,12A1.5,1.5 0 0,1 16.5,10.5Z" />
              </svg>
              {car.transmission}
            </span>
          </div>
          <div className="car-price">
            <span className="price">${car.pricePerDay}/day</span>
            <button
              className="rent-btn"
              onClick={handleRentClick}
              aria-label={`Rent ${car.make} ${car.model}`}
            >
              Rent Now
            </button>
          </div>
        </div>
      </div>
      {showModal && (
        <RentalModal
          car={car}
          onClose={() => setShowModal(false)}
          onRentSubmit={handleRentSubmit}
        />
      )}
    </>
  );
};

CarCard.propTypes = {
  car: PropTypes.shape({
    id: PropTypes.number.isRequired,
    make: PropTypes.string.isRequired,
    model: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    seats: PropTypes.number.isRequired,
    transmission: PropTypes.string.isRequired,
    pricePerDay: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    featured: PropTypes.bool,
    year: PropTypes.number.isRequired,
  }).isRequired,
};

export default CarCard;
