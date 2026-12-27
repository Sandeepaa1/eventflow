import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CalendarCheck,
  Code2,
  MapPin,
  Music,
  ShieldCheck,
  Sparkles,
  Ticket,
  Users,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../components/common/Badge';
import EventCard from '../components/common/EventCard';
import { eventService } from '../services/eventService';
import { formatDate } from '../utils/formatters';

const CATEGORIES = [
  { name: 'Conference', icon: Code2, count: 'Tech & Innovation' },
  { name: 'Workshop', icon: Briefcase, count: 'Hands-on Learning' },
  { name: 'Music', icon: Music, count: 'Live Concerts' },
  { name: 'Networking', icon: Users, count: 'Meet & Connect' },
];

export default function HomePage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    eventService.getPublic().then(setEvents).catch(() => setEvents([]));
  }, []);

  const featuredEvents = events.filter((e) => e.featured).slice(0, 3);
  const heroEvent = featuredEvents[0] || events[0];

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              <Sparkles size={14} />
              Smart Event Discovery &amp; Ticketing
            </div>
            <h1>
              Discover &amp; host <span>unforgettable</span> events effortlessly.
            </h1>
            <p className="hero-subtitle">
              From tech summits and design workshops to live concerts and networking nights —
              EventFlow connects attendees with seamless bookings and empowers organizers with
              real-time tools.
            </p>
            <div className="hero-actions">
              <Link to="/events" className="btn btn-primary btn-lg">
                Explore Events
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/register"
                className="btn btn-lg"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  borderColor: 'rgba(255,255,255,0.22)',
                }}
              >
                Host an Event
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>250+</strong>
                <span>Events Hosted</span>
              </div>
              <div className="hero-stat">
                <strong>18K+</strong>
                <span>Tickets Booked</span>
              </div>
              <div className="hero-stat">
                <strong>99.9%</strong>
                <span>Booking Uptime</span>
              </div>
            </div>
          </div>

          {heroEvent && (
            <div className="hero-visual-card">
              <img
                src={heroEvent.image}
                alt={heroEvent.title}
                className="hero-visual-img"
              />
              <div className="hero-visual-meta">
                <div>
                  <Badge variant="success">Featured Next</Badge>
                  <h3 style={{ marginTop: 8 }}>{heroEvent.title}</h3>
                  <p>
                    <MapPin size={14} />
                    {heroEvent.venue} · {formatDate(heroEvent.date)}
                  </p>
                </div>
                <Link to={`/events/${heroEvent.id}`} className="btn btn-white btn-sm">
                  Book Now
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="section" style={{ paddingBottom: 24 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Browse by Category</h2>
              <p>Find experiences tailored to your interests and goals.</p>
            </div>
            <Link to="/events" className="btn btn-ghost btn-sm">
              View All
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="category-grid">
            {CATEGORIES.map(({ name, icon: Icon, count }) => (
              <Link
                key={name}
                to={`/events?category=${encodeURIComponent(name)}`}
                className="category-card"
              >
                <span className="category-icon">
                  <Icon size={20} />
                </span>
                <div>
                  <h4>{name}</h4>
                  <span>{count}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Featured Upcoming Events</h2>
              <p>Handpicked conferences, workshops, and live shows filling up fast.</p>
            </div>
            <Link to="/events" className="btn btn-secondary btn-sm">
              Explore All Events
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="events-grid">
            {(featuredEvents.length ? featuredEvents : events.slice(0, 3)).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Why EventFlow */}
      <section
        className="section"
        style={{ background: 'var(--color-surface)', borderBlock: '1px solid var(--color-border)' }}
      >
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Built for Modern Event Teams</h2>
              <p>Everything needed to discover, book, and manage events in one place.</p>
            </div>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Ticket size={22} />
              </div>
              <h3>Instant Ticket Booking</h3>
              <p>
                Reserve seats in seconds with live availability counts, transparent pricing, and
                instant booking confirmations.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Zap size={22} />
              </div>
              <h3>Organizer Dashboard</h3>
              <p>
                Create, edit, and track your events, ticket sales, capacity utilization, and
                attendee registrations from a clean dashboard.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <ShieldCheck size={22} />
              </div>
              <h3>Spring Boot API Ready</h3>
              <p>
                Clean Axios service layer with JWT interceptors so connecting your Spring Boot
                backend takes just one environment flag.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Ready to launch your next event?</h2>
              <p>
                Create an organizer account and publish conferences, workshops, or concerts with
                built-in booking management.
              </p>
            </div>
            <Link to="/register" className="btn btn-white btn-lg">
              <CalendarCheck size={18} />
              Start Organizing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
