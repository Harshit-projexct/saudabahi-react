import { Link } from "react-router-dom";
import logo from "/src/assets/logo.png";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo-section">
          <div className="footer-logo">
            <img src={logo} alt="Saudabahi Logo" />
            <h2>Saudabahi</h2>
          </div>
          <p className="footer-description">
            A modern fintech platform for secure and transparent commodity
            trading management.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/membership">Membership</Link>
            </li>
            <li>
              <Link to="/circulars">Circulars</Link>
            </li>
            <li>
              <Link to="/team">Team</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>
            support@saudabahi.com <br />
            +91 7733901154
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Saudabahi. All rights reserved.
      </div>
    </footer>
  );
}
