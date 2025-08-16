import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "../services/authService";

const PrivateRoute = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login", {
        state: {
          from: window.location.pathname,
          message: "Please login to access this page",
        },
      });
    }
  }, [navigate]);

  return isAuthenticated() ? children : null;
};

export default PrivateRoute;
