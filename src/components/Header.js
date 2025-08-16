import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hook/useAuth";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import "../styles/header.css";

export default function Header() {
  const navigate = useNavigate();
  const { isAuth, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [screenSize, setScreenSize] = useState(getCurrentDimension());

  function getCurrentDimension() {
    return {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  }

  useEffect(() => {
    const updateDimension = () => {
      setScreenSize(getCurrentDimension());
      // Close menu when resizing to desktop
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", updateDimension);
    return () => window.removeEventListener("resize", updateDimension);
  }, [screenSize]);

  const handleMenuToggle = () => setMenuOpen(!menuOpen);

  const handleNavigation = (path) => {
    navigate(path);
    setMenuOpen(false); // Close menu after navigation
  };

  return (
    <header className="header">
      <div className="logo">
        <Link to="/" className="logo-link">
          DriveEasy Rentals
        </Link>
      </div>

      {/* Desktop Navigation */}
      {screenSize.width > 768 && (
        <nav className="nav">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/cars">Cars</Link>
            </li>
          </ul>
        </nav>
      )}

      {/* Mobile Navigation Toggle */}
      {screenSize.width <= 768 && (
        <button className="menu-toggle" onClick={handleMenuToggle}>
          {menuOpen ? (
            <CloseIcon style={{ fontSize: "2rem" }} />
          ) : (
            <MenuIcon style={{ fontSize: "2rem" }} />
          )}
        </button>
      )}

      {/* Mobile Menu */}
      {menuOpen && screenSize.width <= 768 && (
        <>
          <div className="mobile-menu">
            <nav className="mobile-nav">
              <ul>
                <li>
                  <button onClick={() => handleNavigation("/")}>Home</button>
                </li>
                <li>
                  <button onClick={() => handleNavigation("/cars")}>
                    Cars
                  </button>
                </li>
                {isAuth ? (
                  <li>
                    <button
                      onClick={() => {
                        logout();
                        setMenuOpen(false);
                      }}
                    >
                      Logout
                    </button>
                  </li>
                ) : (
                  <>
                    <li>
                      <button onClick={() => handleNavigation("/login")}>
                        Login
                      </button>
                    </li>
                    <li>
                      <button onClick={() => handleNavigation("/register")}>
                        Register
                      </button>
                    </li>
                  </>
                )}
              </ul>
            </nav>
          </div>
          <div className="menu-backdrop" onClick={handleMenuToggle}></div>
        </>
      )}

      {/* Desktop Auth Buttons */}
      {screenSize.width > 768 && (
        <div className="auth-buttons">
          {isAuth ? (
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          ) : (
            <>
              <button className="login-btn" onClick={() => navigate("/login")}>
                Login
              </button>
              <button
                className="register-btn"
                onClick={() => navigate("/register")}
              >
                Register
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
