import api from "./api";

/**
 * Logs in a user with email and password
 */
export const loginUser = async (username, password) => {
  try {
    const response = await api.post("/auth/login/", { username, password });

    if (!response.data.success) {
      throw new Error(response.data.message || "Login failed");
    }

    localStorage.setItem("authToken", response.data.token);
    // localStorage.setItem("user", JSON.stringify(response.data.user));
    localStorage.setItem(
      "user",
      JSON.stringify({
        id: response.data.user_id,
        username: response.data.username,
        email: response.data.email,
      })
    );

    // return response.data.user;
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        "Login failed. Please check your credentials."
    );
  }
};

/**
 * Registers a new user
 */
export const registerUser = async (userData) => {
  const response = await api.post("/auth/register/", {
    username: userData.username || userData.email.split("@")[0],
    email: userData.email,
    password: userData.password,
  });

  if (!response.data.token) {
    throw new Error(response.data.error || "Registration failed");
  }

  localStorage.setItem("authToken", response.data.token);
  localStorage.setItem(
    "user",
    JSON.stringify({
      id: response.data.user_id,
      username: response.data.username,
      email: response.data.email,
    })
  );

  return response.data;
};

/**
 * Logs out the current user
 */
export const logoutUser = () => {
  // Clear all auth-related items from storage
  localStorage.removeItem("authToken");
  localStorage.removeItem("user");

  // Optional: Clear any other related data
  localStorage.removeItem("rentalCart");

  // You might want to redirect here or let the component handle it
  // window.location.href = '/login';
};

/**
 * Checks if a user is authenticated
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem("authToken");
};

/**
 * Gets current user data
 */
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

/**
 * Refreshes the authentication token
 */

/*
export const refreshToken = async () => {
  try {
    const response = await api.post("/auth/refresh");

    if (response.data.success) {
      localStorage.setItem("authToken", response.data.token);
      return true;
    }
  } catch (error) {
    logoutUser();
  }
  return false;
};
*/
