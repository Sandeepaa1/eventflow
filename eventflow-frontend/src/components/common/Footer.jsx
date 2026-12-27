import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from './BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { openAuthModal } = useAuth();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* Newsletter Band */}
        <div className="footer-newsletter">
          <div>
            <h3>Stay ahead of what&apos;s happening.</h3>
            <p>Get weekly updates on trending summits, workshops, and early-bird passes.</p>
          </div>

          {subscribed ? (
            <div className="footer-subscribed-pill">
              <CheckCircle2 size={18} />
              <span>Thanks for subscribing! Watch your inbox.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="footer-newsletter-form">
              <div className="input-with-icon" style={{ flex: 1 }}>
                <Mail size={16} className="input-icon" />
                <input
                  type="email"
                  className="footer-newsletter-input"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  aria-label="Email address for newsletter"
                />
              </div>
              <button type="submit" className="btn btn-primary">
                <Send size={15} />
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* Main 5-Column Directory */}
        <div className="footer-grid footer-grid-pro">
          <div>
            <Link to="/" className="brand">
              <BrandLogo theme="dark" size={36} />
            </Link>
            <p className="footer-brand-desc">
              A modern event management and ticketing platform built for seamless discovery,
              instant booking, and effortless organizer control.
            </p>
            <div className="footer-socials" aria-label="Social links">
              <a href="https://github.com/Sandeepaa1/eventflow" target="_blank" rel="noreferrer" className="footer-social-btn" title="GitHub">
                <Globe size={16} />
              </a>
              <Link to="/contact" className="footer-social-btn" title="Email Us">
                <Mail size={16} />
              </Link>
              <Link to="/about" className="footer-social-btn" title="Share EventFlow">
                <Share2 size={16} />
              </Link>
            </div>
          </div>

          <div>
            <h4>Discover</h4>
            <ul className="footer-links">
              <li>
                <Link to="/events">All Events</Link>
              </li>
              <li>
                <Link to="/events?category=Conference">Conferences</Link>
              </li>
              <li>
                <Link to="/events?category=Workshop">Workshops</Link>
              </li>
              <li>
                <Link to="/events?category=Music">Live Music</Link>
              </li>
              <li>
                <Link to="/events?category=Networking">Networking</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Platform</h4>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => openAuthModal('register')}
                >
                  Host an Event
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => openAuthModal('login')}
                >
                  Sign In
                </button>
              </li>
              <li>
                <Link to="/about">About EventFlow</Link>
              </li>
              <li>
                <Link to="/faq">Help &amp; FAQ</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Support &amp; Legal</h4>
            <ul className="footer-links">
              <li>
                <Link to="/contact">Contact Support</Link>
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
            <h4>Colombo HQ</h4>
            <ul className="footer-links footer-contact-list">
              <li>
                <MapPin size={15} />
                <span>Level 8, Galle Road, Colombo 03</span>
              </li>
              <li>
                <Mail size={15} />
                <span>hello@eventflow.lk</span>
              </li>
              <li>
                <Phone size={15} />
                <span>+94 11 234 5678</span>
              </li>
              <li>
                <Clock size={15} />
                <span>Mon–Sat · 8:30 AM – 6:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="footer-bottom footer-bottom-pro">
          <span>© {CURRENT_YEAR} EventFlow. All rights reserved.</span>

          <div className="footer-bottom-right">
            <span className="footer-status-pill">
              <span className="status-dot" aria-hidden="true" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
