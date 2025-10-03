import React from "react";
import "./home.css"; // CSS for hero styles

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <h1>Search Your Next Home</h1>
          <p>Find new & featured property located in your local city.</p>

          {/* Search Form */}
          <form className="hero-search">
            <div className="search-box">
              <input type="text" placeholder="City / Street" />
            </div>
            <div className="search-box">
              <input type="text" placeholder="Property Type" />
            </div>
            <div className="search-box">
              <input type="text" placeholder="Price Range" />
            </div>
            <button type="submit" className="search-btn">Search</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
