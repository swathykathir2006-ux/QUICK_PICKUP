import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "./Brand.jsx";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Brand />
            <p>Your neighbourhood favourites, ready when you are.</p>
            <div className="footer-socials" aria-label="Social media">
              <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={17} /></a>
              <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={17} /></a>
              <a href="https://www.twitter.com/" aria-label="Twitter" target="_blank" rel="noreferrer"><Twitter size={17} /></a>
            </div>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <Link to="/">Discover restaurants</Link>
            <Link to="/orders">Your orders</Link>
            <Link to="/profile">Your account</Link>
          </div>
          <div className="footer-column">
            <h2>Get in touch</h2>
            <a href="mailto:hello@quickpickup.in"><Mail size={15} /> hello@quickpickup.in</a>
            <span><MapPin size={15} /> Bengaluru, India</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Quick Pickup. Made for good food.</span>
          <div><Link to="/legal/terms">Terms & Conditions</Link><Link to="/legal/privacy">Privacy Policy</Link></div>
          <a className="back-to-top" href="#top" aria-label="Back to top"><ArrowUpRight size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
