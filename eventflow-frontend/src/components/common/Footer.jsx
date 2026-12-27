import { CalendarDays, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand">
              <span className="brand-mark">
                <CalendarDays size={20} strokeWidth={2.2} />
              </span>
              <span>
                Event<span style={{ color: '#818cf8' }}>Flow</span>
              </span>
            </Link>
            <p style={{ fontSize: 14, maxWidth: 320 }}>
              A modern event management and ticketing platform built for seamless discovery,
              instant booking, and effortless organizer control.
            </p>
          </div>

          <div>
            <h4>Platform</h4>
            <ul className="footer-links">
              <li>
                <Link to="/events">Browse Events</Link>
              </li>
              <li>
                <Link to="/my-bookings">My Bookings</Link>
              </li>
              <li>
                <Link to="/dashboard">Organizer Dashboard</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Account</h4>
            <ul className="footer-links">
              <li>
                <Link to="/login">Sign In</Link>
              </li>
              <li>
                <Link to="/register">Create Account</Link>
              </li>
              <li>
                <Link to="/dashboard/events">Manage Events</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={15} /> Colombo 03, Sri Lanka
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
          <span>Frontend: React + Vite · Ready for Spring Boot REST API</span>
        </div>
      </div>
    </footer>
  );
}
