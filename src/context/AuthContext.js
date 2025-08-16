import { createContext, useState, useEffect } from "react";
import { getCurrentUser, isAuthenticated } from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const authenticated = isAuthenticated();
      setIsAuth(authenticated);
      setUser(authenticated ? getCurrentUser() : null);
    };

    checkAuth();
    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
    };
  }, []);

  const logout = () => {
    // logoutUser(); // Uncomment if you have this function
    setUser(null);
    setIsAuth(false);
  };

  const value = {
    user,
    isAuth,
    setUser,
    setIsAuth,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
