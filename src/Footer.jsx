import React from "react";
import "./footer.css"; // create this file for styling

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About */}
        <div className="footer-section">
          <h3>About Us</h3>
          <p>
            We help you find your dream home with ease. Browse properties, buy, sell, or rent with confidence.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: info@realestate.com</p>
          <p>Phone: +123 456 7890</p>
          <p>123 Real Estate St, Your City, Country</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Real Estate. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
