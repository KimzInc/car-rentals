import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import RegistrationPage from "./pages/RegistrationPage";
import LoginPage from "./pages/LoginPage";

import RentalConfirmationPage from "./pages/RentalConfirmationPage";
import "./App.css";
import "./styles/main.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            {/* Main home route */}
            <Route path="/" element={<HomePage />} />
            {/* Registration route */}
            <Route path="/register" element={<RegistrationPage />} />
            {/* Rental confirmation route */}
            <Route
              path="/rental-confirmation"
              element={<RentalConfirmationPage />}
            />
            <Route path="/login" element={<LoginPage />} />
            {/* Add more routes here as needed */}
            {/* Optional: 404 catch-all route */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
