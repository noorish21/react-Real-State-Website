import React from "react";
import "./about.css"; // CSS file
import AboutImage from "./about.jpg"; // import the image from src folder

const About = () => {
  return (
    <section className="about">
      <div className="about-container">
        {/* Left: Image */}
        <div className="about-image">
          <img src={AboutImage} alt="About Us" />
        </div>

        {/* Right: Text */}
        <div className="about-text">
          <h2>About Us</h2>
          <p>
            Welcome to our real estate website! We are dedicated to helping you find your dream home
            in your preferred location. Explore a wide range of properties including apartments,
            houses, and commercial spaces.
          </p>
          <p>
            Our team of experienced real estate professionals ensures a smooth and transparent
            buying, selling, or renting process.
          </p>
          <button className="about-btn">Learn More</button>
        </div>
      </div>
    </section>
  );
};

export default About;
