import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./Header";
import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";
import Packages from "./Packages"; // Import Packages component
import Footer from "./Footer";

const App = () => {
  return (
    <>
      {/* Sticky Header */}
      <Header />

      {/* Front page: Home + About + Services + Packages + Contact */}
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <About />
              <Services />
              <Packages />
              <Contact />
            </>
          }
        />

        {/* Other pages */}
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default App;
