import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/rentalConfirmation.css";

const RentalConfirmationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { rental } = location.state || {};

  // Handle case where user accesses page directly without rental data
  if (!rental) {
    return (
      <div className="confirmation-container">
        <h2>No Rental Information Found</h2>
        <p>Please start a new rental process from the home page.</p>
        <button onClick={() => navigate("/")} className="home-button">
          Back to Home
        </button>
      </div>
    );
  }

  // Calculate rental duration and total
  const startDate = new Date(rental.startDate);
  const endDate = new Date(rental.endDate);
  const rentalDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
  const totalPrice = rentalDays * rental.car.pricePerDay;

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <h2>Your Rental is Confirmed!</h2>
        <div className="confirmation-details">
          <div className="vehicle-info">
            <h3>
              {rental.car.make} {rental.car.model}
            </h3>
            <img
              src={process.env.PUBLIC_URL + rental.car.image}
              alt={`${rental.car.make} ${rental.car.model}`}
            />
          </div>

          <div className="rental-info">
            <h3>Rental Details</h3>
            <div className="detail-row">
              <span>Pickup Date:</span>
              <span>{startDate.toLocaleDateString()}</span>
            </div>
            <div className="detail-row">
              <span>Return Date:</span>
              <span>{endDate.toLocaleDateString()}</span>
            </div>
            <div className="detail-row">
              <span>Duration:</span>
              <span>
                {rentalDays} day{rentalDays !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="detail-row">
              <span>Daily Rate:</span>
              <span>${rental.car.pricePerDay}/day</span>
            </div>
            <div className="detail-row total">
              <span>Total:</span>
              <span>${totalPrice}</span>
            </div>
          </div>
        </div>

        <div className="confirmation-actions">
          <button onClick={() => window.print()} className="print-button">
            Print Receipt
          </button>
          <button onClick={() => navigate("/")} className="home-button">
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default RentalConfirmationPage;
