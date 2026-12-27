import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CalendarCheck,
  ChevronDown,
  Code2,
  MapPin,
  Music,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
  Users,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import checkinImg from '../assets/brand/event-checkin.jpg';
import organizerStageImg from '../assets/brand/organizer-stage.jpg';
import Badge from '../components/common/Badge';
import EventCard from '../components/common/EventCard';
import { useAuth } from '../context/AuthContext';
import { eventService } from '../services/eventService';
import { formatDate } from '../utils/formatters';

const CATEGORIES = [
  { name: 'Conference', icon: Code2, count: 'Tech & Innovation' },
  { name: 'Workshop', icon: Briefcase, count: 'Hands-on Learning' },
  { name: 'Music', icon: Music, count: 'Live Concerts' },
  { name: 'Networking', icon: Users, count: 'Meet & Connect' },
];

const PARTNERS = [
  'BMICH Colombo',
  'Trace Expert City',
  'Dev Collective LK',
  'Rhythm Pulse',
  'DesignCraft Studio',
  'Apex Forum',
];

const STEPS = [
  {
    num: '01',
    icon: Search,
    title: 'Discover Curated Events',
    desc: 'Filter admin-verified conferences, workshops, concerts, and networking sessions by category, date, or price.',
  },
  {
    num: '02',
    icon: Ticket,
    title: 'Reserve Seats Instantly',
    desc: 'See live remaining seats, choose your quantity, and receive a confirmed booking reference ID in seconds.',
  },
  {
    num: '03',
    icon: CalendarCheck,
    title: 'Attend or Host Seamlessly',
    desc: 'Manage tickets in My Bookings or switch to your Organizer Workspace to track sales and approvals live.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'EventFlow turned our annual developer summit into our smoothest event yet. Live seat counts and the organizer dashboard saved hours of spreadsheet work.',
    name: 'Nimal Perera',
    role: 'Lead Organizer · Sri Lanka Dev Collective',
    initials: 'NP',
  },
  {
    quote:
      'Booking tickets took less than 30 seconds and I loved having zero hidden fees. Managing my event passes from My Bookings is effortless.',
    name: 'Tharushi Fernando',
    role: 'Product Designer · Colombo',
    initials: 'TF',
  },
  {
    quote:
      'Having a built-in Admin approval queue and RBAC role management makes EventFlow feel like a real enterprise ticketing platform.',
    name: 'Amaya Jayawardena',
    role: 'Platform Operations · EventFlow',
    initials: 'AJ',
  },
];

const HOME_FAQS = [
  {
    q: 'Are all events on EventFlow verified before going live?',
    a: 'Yes. Every organizer submission passes through the Admin approval queue before appearing on the public Explore Events page.',
  },
  {
    q: 'Can I cancel a ticket reservation later?',
    a: 'Yes. Open My Bookings while signed in and click Cancel next to your pass — reserved seats are released back automatically.',
  },
  {
    q: 'How do I start hosting my own events?',
    a: 'Sign up with an Organizer account, open your Dashboard, add event details and a cover image, and submit for quick admin approval.',
  },
];

export default function HomePage() {
  const { openAuthModal } = useAuth();
  const [events, setEvents] = useState([]);
  const [openFaq, setOpenFaq] = useState(0);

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
              <button
                type="button"
                onClick={() => openAuthModal('register')}
                className="btn btn-lg"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  borderColor: 'rgba(255,255,255,0.22)',
                }}
              >
                Host an Event
              </button>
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

      {/* Trusted Venues & Communities Strip */}
      <section className="partners-strip">
        <div className="container">
          <p className="partners-label">Trusted by leading venues, societies &amp; event teams</p>
          <div className="partners-row">
            {PARTNERS.map((partner) => (
              <span key={partner} className="partner-pill">
                {partner}
              </span>
            ))}
          </div>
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

      {/* How It Works Showcase */}
      <section
        className="section"
        style={{
          background: 'var(--color-surface)',
          borderBlock: '1px solid var(--color-border)',
        }}
      >
        <div className="container">
          <div className="split-showcase">
            <div>
              <span className="eyebrow-light">How It Works</span>
              <h2 className="split-heading">From discovery to check-in in three simple steps.</h2>
              <div className="steps-stack">
                {STEPS.map(({ num, icon: Icon, title, desc }) => (
                  <div key={num} className="step-row">
                    <div className="step-icon-box">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3>
                        <span className="step-num">{num}</span> {title}
                      </h3>
                      <p>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="showcase-media-card">
              <img
                src={checkinImg}
                alt="Attendee checking in smoothly at an event entrance"
                className="showcase-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why EventFlow */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Built for Modern Event Teams</h2>
              <p>Everything needed to discover, book, and manage events in one place.</p>
            </div>
            <Link to="/about" className="btn btn-ghost btn-sm">
              Learn About Us
              <ArrowRight size={15} />
            </Link>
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
                Create, edit, and track your events, cover images, ticket sales, capacity
                utilization, and attendee registrations.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <ShieldCheck size={22} />
              </div>
              <h3>Admin Approval &amp; RBAC</h3>
              <p>
                Role-based protection across Attendees, Organizers, and Admins with built-in event
                moderation and JWT-ready API architecture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Organizer Spotlight */}
      <section
        className="section"
        style={{
          background: 'var(--color-surface)',
          borderBlock: '1px solid var(--color-border)',
        }}
      >
        <div className="container">
          <div className="split-showcase reverse">
            <div className="showcase-media-card">
              <img
                src={organizerStageImg}
                alt="Organizer managing live auditorium event setup"
                className="showcase-img"
              />
            </div>
            <div>
              <span className="eyebrow-light">For Event Organizers</span>
              <h2 className="split-heading">Host sold-out events with total visibility.</h2>
              <p className="split-text">
                Upload stunning event banners, set ticket pricing and seat limits, monitor fill
                rates in real time, and manage attendee bookings from a sleek dedicated workspace.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="btn btn-primary"
                >
                  Start Hosting Free
                  <ArrowRight size={16} />
                </button>
                <Link to="/about" className="btn btn-secondary">
                  Explore Features
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Loved by Attendees &amp; Organizers</h2>
              <p>See what communities across Sri Lanka say about running events on EventFlow.</p>
            </div>
          </div>

          <div className="features-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="testimonial-card">
                <div className="testimonial-stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={15} fill="currentColor" />
                  ))}
                  <Quote size={20} style={{ marginLeft: 'auto', opacity: 0.25 }} />
                </div>
                <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="testimonial-author">
                  <span className="user-avatar">{t.initials}</span>
                  <div>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section
        className="section"
        style={{
          background: 'var(--color-surface)',
          borderBlock: '1px solid var(--color-border)',
        }}
      >
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="section-header" style={{ textAlign: 'center', justifyContent: 'center', flexDirection: 'column', alignItems: 'center' }}>
            <h2>Quick Answers</h2>
            <p>Common questions about booking and hosting on EventFlow.</p>
          </div>

          <div className="faq-list">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={18} className="faq-chevron" />
                  </button>
                  {isOpen && (
                    <div className="faq-answer">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 22 }}>
            <Link to="/faq" className="btn btn-secondary btn-sm">
              View All FAQs
              <ArrowRight size={15} />
            </Link>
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
            <button
              type="button"
              onClick={() => openAuthModal('register')}
              className="btn btn-white btn-lg"
            >
              <CalendarCheck size={18} />
              Start Organizing
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
