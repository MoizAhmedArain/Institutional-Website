import React from 'react';
import './Header.css';
import { Phone, Mail, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/#about' }, // Assuming about is a section on home
    { name: 'Academics', path: '/#academics' }, // Assuming academics is a section on home
    { name: 'Courses', path: '/courses' },
    { name: 'E-Books', path: '/ebooks' },
    { name: 'Admissions', path: '/apply' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="header-wrapper">
      {/* Top Utility Header */}
      <div className="top-header">
        <div className="container top-header-content">
          <div className="top-header-left">
            <span className="contact-item">
              <Phone size={14} /> 111 277 111
            </span>
            <span className="contact-item">
              <Mail size={14} /> info@beaconhouse.net
            </span>
          </div>
          <div className="top-header-right">
            <Link to="/admin" className="top-link">ADMIN</Link>
            <div className="divider"></div>
            <Link to="/contact" className="top-link">CONTACT US</Link>
            <div className="divider"></div>
            <Link to="/uniforms" className="top-link">UNIFORM RETAILERS</Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="main-nav">
        <div className="container nav-content">
          <Link to="/" className="logo">
            <span className="logo-text">ROYAL GRAMMAR</span>
          </Link>

          {/* Desktop Menu */}
          <ul className={`nav-links ${isMenuOpen ? 'mobile-open' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.path} 
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Toggle */}
          <button className="mobile-menu-btn" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
