import api from "./api";
import { loginUser } from "./authService";

/**
 * Processes a rental submission
 * @param {Object} rentalData - Rental information
 * @param {Function} navigate - Navigation function from react-router
 * @param {Function} onSuccess - Callback for successful rental
 * @param {Function} onError - Callback for rental errors
 */

export const handleRentalSubmission = async (
  rentalData,
  navigate,
  onSuccess,
  onError
) => {
  try {
    if (rentalData.email) {
      // For logged-in users
      await loginUser(rentalData.email, rentalData.password);
      const rental = await processRental({
        carId: rentalData.car.id,
        car: rentalData.car, // Preserve full car data
        startDate: rentalData.startDate,
        endDate: rentalData.endDate,
      });
      onSuccess?.(rental);
      navigate("/rental-confirmation", { state: { rental } });
    } else {
      // For guest checkout
      navigate("/register", {
        state: {
          rentalData: {
            carId: rentalData.car.id,
            car: rentalData.car,
            startDate: rentalData.startDate,
            endDate: rentalData.endDate,
            email: rentalData.email,
          },
          redirectTo: "/rental-confirmation",
        },
      });
    }
  } catch (error) {
    onError?.(error);
  }
};

export const processRental = async (rentalData) => {
  try {
    const response = await api.post("/rentals/", {
      headers: {
        Authorization: `Token ${localStorage.getItem("authToken")}`,
      },

      car: rentalData.carId, // Matches your CreateRentalSerializer
      start_date: formatDateForBackend(rentalData.startDate), // Convert to YYYY-MM-DD
      end_date: formatDateForBackend(rentalData.endDate),
    });

    if (response.status !== 201) {
      // Your backend returns 201 on success
      throw new Error(response.data?.detail || "Rental processing failed");
    }

    return {
      ...response.data,
      car: rentalData.car, // Preserve frontend car data for confirmation
    };
  } catch (error) {
    console.error("Rental error:", error.response?.data);
    throw new Error(
      error.response?.data?.non_field_errors?.[0] || // Handles serializer non-field errors
        Object.values(error.response?.data)[0]?.[0] || // Handles field-specific errors
        "Failed to process rental"
    );
  }
};

// Helper function to format dates
const formatDateForBackend = (dateString) => {
  const date = new Date(dateString);
  return date.toISOString().split("T")[0]; // YYYY-MM-DD format
};

/**
 * Get rental by ID
 */
export const getRental = async (rentalId) => {
  const response = await api.get(`/rentals/${rentalId}`);

  if (!response.data.success) {
    throw new Error(response.data.message || "Failed to fetch rental");
  }

  return response.data.rental;
};
