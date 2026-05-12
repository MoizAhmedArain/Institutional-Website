import React from 'react';
import './Footer.css';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h3 className="footer-brand">ROYAL GRAMMAR SCHOOL</h3>
          <p className="footer-desc">Providing quality education with a modern approach for the leaders of tomorrow.</p>
          <div className="social-links">
            <a href="https://www.instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/apply">Admissions</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/ebooks">E-Books</Link></li>
            <li><Link to="/#academics">Academics</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul className="contact-info">
            <li>
              <MapPin size={18} />
              <span>School Address, Karachi, Pakistan</span>
            </li>
            <li>
              <Phone size={18} />
              <a href="tel:111277111">111 277 111</a>
            </li>
            <li>
              <Mail size={18} />
              <a href="mailto:info@beaconhouse.net">info@beaconhouse.net</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Royal Grammar School. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
