import React from "react";
import "./contact.css";

const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-overlay">
        <div className="contact-container">
          {/* Left: Text */}
          <div className="contact-text">
            <h2>Get in Touch</h2>
            <p>
              Have any questions or want to discuss your next property? Reach out to us. Our team
              is here to help you find your dream home.
            </p>
            <button className="contact-btn">Contact Us</button>
          </div>

          {/* Right: Form */}
          <div className="contact-form-container">
            <form className="contact-form">
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your Name" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Your Email" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Your Message" rows="5"></textarea>
              </div>
              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
