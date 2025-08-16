import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { processRental } from "../services/rentalService";
import "../styles/registration.css";
import Spinner from "../components/spinner";

const RegistrationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [rentalData, setRentalData] = useState(null);

  // Initialize form data
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (location.state?.rentalData) {
      setRentalData(location.state.rentalData);
      setFormData((prev) => ({
        ...prev,
        email: location.state.rentalData.email || "",
      }));
    }
  }, [location]);

  const validate = () => {
    const newErrors = {};

    if (!formData.username) newErrors.username = "Username is required"; // Changed key from name to username
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      // 1. Register user
      await registerUser({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      // 2. Process rental if exists
      if (rentalData) {
        await processRental(rentalData);
        navigate(location.state.redirectTo || "/rental-confirmation", {
          state: { rental: rentalData },
        });
      } else {
        navigate("/");
      }
    } catch (error) {
      setErrors({ form: error.message });
    } finally {
      setIsSubmitting(false);
      setIsLoading(false);
    }
  };

  return (
    <div className="registration-page">
      <h2>Complete Registration</h2>

      {rentalData && (
        <div className="rental-summary">
          <h3>Your Rental:</h3>
          <p>
            {rentalData.car.make} {rentalData.car.model}
          </p>
          <p>
            Dates: {new Date(rentalData.startDate).toLocaleDateString()} to{" "}
            {new Date(rentalData.endDate).toLocaleDateString()}
          </p>
          <p>Total: ${calculateTotal(rentalData)}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {errors.form && <div className="error-message">{errors.form}</div>}

        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className={errors.username ? "error" : ""}
          />
          {errors.username && (
            <span className="error-text">{errors.username}</span>
          )}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "error" : ""}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? "error" : ""}
          />
          {errors.password && (
            <span className="error-text">{errors.password}</span>
          )}
        </div>

        <div className="form-group">
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={errors.confirmPassword ? "error" : ""}
          />
          {errors.confirmPassword && (
            <span className="error-text">{errors.confirmPassword}</span>
          )}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {/* {isSubmitting ? "Processing..." : "Complete Registration"} */}
          {isSubmitting ? (
            <>
              <Spinner size={16} color="#fff" /> Processing...
            </>
          ) : (
            "Complete Registration"
          )}
        </button>
      </form>
    </div>
  );
};

// Helper function to calculate rental total
// function calculateTotal(rentalData) {
//   const start = new Date(rentalData.startDate);
//   const end = new Date(rentalData.endDate);
//   const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
//   return days * rentalData.car.pricePerDay;
// }
function calculateTotal(rentalData) {
  if (
    !rentalData?.car?.pricePerDay ||
    !rentalData.startDate ||
    !rentalData.endDate
  )
    return 0;

  const days = Math.ceil(
    (new Date(rentalData.endDate) - new Date(rentalData.startDate)) /
      (1000 * 60 * 60 * 24)
  );
  return (days * rentalData.car.pricePerDay).toFixed(2);
}

export default RegistrationPage;
