import React, { useState } from "react";
import "../data/styles/footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    if (!email) {
      alert("Please enter a valid email");
      return;
    }
    alert(`Subscribed with ${email}`);
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="footer-top">

        {/* Newsletter */}
        <div className="newsletter">
          <h3>Subscribe to our Newsletter</h3>
          <p>Get updates on new products and offers.</p>
          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button onClick={handleSubscribe}>Subscribe</button>
          </div>
        </div>

        {/* Links */}
        <div className="footer-links">
          <div>
            <h4>Company</h4>
            <ul>
              <li onClick={() => navigate("/about")}>About Us</li>
              <li onClick={() => navigate("/careers")}>Careers</li>
            </ul>
          </div>

          <div>
            <h4>Support</h4>
            <ul>
              <li onClick={() => navigate("/contact")}>Contact Us</li>
              <li onClick={() => navigate("/faqs")}>FAQs</li>
            </ul>
          </div>

          <div>
            <h4>Legal</h4>
            <ul>
              <li onClick={() => navigate("/privacy")}>Privacy Policy</li>
              <li onClick={() => navigate("/terms")}>Terms & Conditions</li>
            </ul>
          </div>
        </div>

        {/* Social */}
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <FaFacebookF onClick={() => window.open("https://facebook.com", "_blank")} />
            <FaTwitter onClick={() => window.open("https://twitter.com", "_blank")} />
            <FaInstagram onClick={() => window.open("https://instagram.com", "_blank")} />
            <FaLinkedinIn onClick={() => window.open("https://linkedin.com", "_blank")} />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Organic Store. All rights reserved.</p>
      </div>
    </footer>
  );
}
