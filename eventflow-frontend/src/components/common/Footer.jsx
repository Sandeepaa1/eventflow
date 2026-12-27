import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand">
              <BrandLogo theme="dark" size={36} />
            </Link>
            <p style={{ fontSize: 14, maxWidth: 320 }}>
              A modern event management and ticketing platform built for seamless discovery,
              instant booking, and effortless organizer control.
            </p>
          </div>

          <div>
            <h4>Company</h4>
            <ul className="footer-links">
              <li>
                <Link to="/about">About EventFlow</Link>
              </li>
              <li>
                <Link to="/events">Explore Events</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/faq">Help &amp; FAQ</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Account &amp; Legal</h4>
            <ul className="footer-links">
              <li>
                <Link to="/login">Sign In</Link>
              </li>
              <li>
                <Link to="/register">Host an Event</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms">Terms of Service</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={15} /> Level 8, Galle Road, Colombo 03
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={15} /> hello@eventflow.lk
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={15} /> +94 11 234 5678
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {CURRENT_YEAR} EventFlow. All rights reserved.</span>
          <span>Built with React + Vite · Ready for Spring Boot REST API</span>
        </div>
      </div>
    </footer>
  );
}
