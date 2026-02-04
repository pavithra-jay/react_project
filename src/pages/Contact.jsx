import React from "react";
import "../data/styles/statisPages.css";

export default function Contact() {
  return (
    <div className="static-page">
      <h1>Contact Us</h1>
      <p>We’d love to hear from you.</p>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea rows="4" placeholder="Your Message"></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}


