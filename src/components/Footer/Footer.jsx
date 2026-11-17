import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquareHeart, MapPin } from 'lucide-react';
import bnbLogo from '../../assets/bnb-logo.png'
import './Footer.css';

export default function Footer({ onOpenInquiry }) {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <img src={bnbLogo} alt="Butter & Bloom Bakery" className="footer-logo" />
          <h3>Butter & Bloom Bakery</h3>
          <p className="footer-tagline">
            Small-batch, scratch-baked sweets made to order in Mississippi.
          </p>
          <span className="footer-location">
            <MapPin size={15} /> Local Mississippi Pickup 
            <br />
            Based in Copiah County
          </span>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/" onClick={handleScrollToTop}>Home</Link></li>
            <li><Link to="/menu" onClick={handleScrollToTop}>Menu</Link></li>
            <li><Link to="/about" onClick={handleScrollToTop}>About</Link></li>
          </ul>
        </div>

        <div className="footer-cta">
          <h4>Custom Orders</h4>
          <p>Planning an event or craving something sweet? Send an inquiry anytime.</p>
          <button onClick={onOpenInquiry} className="footer-inquiry-btn">
            <MessageSquareHeart size={16} /> Inquire Now
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="cottage-disclaimer">
          Made in a home kitchen in compliance with Mississippi Cottage Food Law. Not subject to state inspection.
        </p>
        <p className="copyright">
          &copy; {currentYear} Butter & Bloom Bakery. All rights reserved.
        </p>
      </div>
    </footer>
  );
}