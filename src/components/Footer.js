import React from "react";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>DriveEasy Rentals</h3>
          <p>Your trusted car rental service</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/cars">Cars</a>
            </li>
            <li>
              <a href="/about">About</a>
            </li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Our Location</h4>
          <p>123 Car Rental Avenue</p>
          <p>Nairobi CBD</p>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} DriveEasy Rentals. All rights
        reserved.
      </div>
    </footer>
  );
}
