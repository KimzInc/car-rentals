import React, { useState } from "react";
import "../styles/rentalModal.css";
import { useNavigate } from "react-router-dom";

const RentalModal = ({ car, onClose, onRentSubmit }) => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    startDate: "",
    endDate: "",
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Update the handleSubmit function in RentalModal.js
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.startDate || !formData.endDate) {
      setError("Please select both pickup and return dates");
      return;
    }
    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      setError("Return date must be after pickup date");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const rentalData = {
      carId: car.id,
      car: car, // Include full car object for confirmation page
      startDate: formData.startDate,
      endDate: formData.endDate,
    };

    try {
      if (isLogin) {
        // Handle login and rental
        await onRentSubmit({
          ...rentalData,
          email: formData.email,
          password: formData.password,
        });
      } else {
        // Redirect to registration with rental data
        navigate("/register", {
          state: {
            rentalData,
            redirectTo: "/rental-confirmation",
          },
        });
        onClose();
      }
    } catch (err) {
      setError(err.message || "Submission failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>
          ×
        </button>
        <h2>
          Rent {car.make} {car.model}
        </h2>

        <div className="tabs">
          <button
            className={`tab ${!isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(false)}
          >
            New Customer
          </button>
          <button
            className={`tab ${isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(true)}
          >
            Returning Customer
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="date-selection">
            <div className="form-group">
              <label>Pickup Date</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
            <div className="form-group">
              <label>Return Date</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
                min={
                  formData.startDate || new Date().toISOString().split("T")[0]
                }
              />
            </div>
          </div>

          {isLogin ? (
            <div className="auth-fields">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          ) : (
            <div className="guest-notice">
              <p>
                You'll create an account during checkout after entering your
                contact information.
              </p>
            </div>
          )}

          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Processing..."
                : isLogin
                ? "Login & Continue"
                : "Continue to Checkout"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RentalModal;
