import React from "react";
import "./packages.css";

const Packages = () => {
  return (
    <section className="packages">
      <div className="container">
        <h2>Our Packages</h2>
        <p>Choose the plan that suits you best and start finding your dream home.</p>

        <div className="package-cards">
          <div className="package-card">
            <h3>Weekly Plan</h3>
            <p className="price">$5 / week</p>
            <ul>
              <li>Access to new properties</li>
              <li>Consultation support</li>
              <li>Priority updates</li>
            </ul>
            <button className="package-btn">Choose Plan</button>
          </div>

          {/* Active / Most Popular Plan */}
          <div className="package-card active">
            <h3>Monthly Plan</h3>
            <p className="price">$18 / month</p>
            <ul>
              <li>All Weekly Plan features</li>
              <li>Exclusive listings</li>
              <li>Personalized support</li>
            </ul>
            <button className="package-btn">Choose Plan</button>
          </div>

          <div className="package-card">
            <h3>Yearly Plan</h3>
            <p className="price">$200 / year</p>
            <ul>
              <li>All Monthly Plan features</li>
              <li>Dedicated agent support</li>
              <li>VIP property alerts</li>
            </ul>
            <button className="package-btn">Choose Plan</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Packages;
