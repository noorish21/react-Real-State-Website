import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => (
  <header className="header">
    <div className="header-container">
      <div className="logo"><Link to="/">MyLogo</Link></div>
      <nav>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
      <div className="right-section">
        <span>My List</span>
        <button className="signup-btn">Sign Up</button>
      </div>
    </div>
  </header>
);

export default Header;
