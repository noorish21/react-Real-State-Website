import React from "react";
import "./services.css"; // create this file for styling

const Services = () => {
  return (
    <section className="services">
      <div className="container">
        <h2>Our Services</h2>
        <p>We provide a wide range of real estate services to help you find your dream home.</p>

        <div className="service-cards">
          <div className="card">
            <h3>Buy Property</h3>
            <p>Find and purchase your ideal property with our expert guidance.</p>
          </div>
          <div className="card">
            <h3>Sell Property</h3>
            <p>Get the best value for your property with our professional selling services.</p>
          </div>
          <div className="card">
            <h3>Rent Property</h3>
            <p>Browse and rent properties that match your needs and budget.</p>
          </div>
          <div className="card">
            <h3>Property Management</h3>
            <p>We manage properties efficiently to ensure smooth renting and maintenance.</p>
          </div>
          <div className="card">
            <h3>Home Consultation</h3>
            <p>Receive expert advice and consultation for buying or selling your property.</p>
          </div>
          <div className="card">
            <h3>Legal Assistance</h3>
            <p>Get legal support for property transactions, agreements, and documentation.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
