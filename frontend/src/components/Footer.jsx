import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              ARZIN AI<span className="logo-dot"></span>
            </Link>
            <p className="footer-description">
              Custom software development, intelligent automation, and premium IT solutions engineered for performance and scale.
            </p>
          </div>

          <div>
            <h3 className="footer-column-title">Services</h3>
            <ul className="footer-links">
              <li><Link to="/services#projects" className="footer-link">Custom Projects</Link></li>
              <li><Link to="/services#web" className="footer-link">Web & App Dev</Link></li>
              <li><Link to="/services#research" className="footer-link">Research Support</Link></li>
              <li><Link to="/services#system" className="footer-link">System Support</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-column-title">Company</h3>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/work" className="footer-link">Our Work</Link></li>
              <li><Link to="/#faq" className="footer-link">FAQ</Link></li>
              <li><Link to="/contact" className="footer-link">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-column-title">Support Hours</h3>
            <p className="footer-description" style={{ fontSize: '0.88rem', marginBottom: '0.75rem' }}>
              Monday – Saturday: 09:00 AM – 08:00 PM
            </p>
            <p className="footer-description" style={{ fontSize: '0.88rem' }}>
              Emergency System Support: 24/7 active response
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} ARZIN AI. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="#" className="footer-link">Privacy Policy</Link>
            <Link to="#" className="footer-link">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
