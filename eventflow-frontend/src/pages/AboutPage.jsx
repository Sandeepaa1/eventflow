import {
  ArrowRight,
  Award,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Target,
  Ticket,
  Users,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutTeamImg from '../assets/brand/about-team.jpg';
import organizerStageImg from '../assets/brand/organizer-stage.jpg';
import Badge from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';

const STATS = [
  { value: '250+', label: 'Events Published' },
  { value: '18,500+', label: 'Tickets Reserved' },
  { value: '95+', label: 'Active Organizers' },
  { value: '99.9%', label: 'Platform Uptime' },
];

const VALUES = [
  {
    icon: Zap,
    title: 'Speed & Simplicity',
    desc: 'From finding an event to confirming tickets, every interaction is designed to feel instant and effortless.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust & Security',
    desc: 'Strict Role-Based Access Control (RBAC) and admin event approvals keep listings reliable and safe.',
  },
  {
    icon: HeartHandshake,
    title: 'Community First',
    desc: 'We empower local tech societies, universities, artists, and corporate leaders to bring people together.',
  },
];

const ROLE_CARDS = [
  {
    role: 'For Attendees',
    badge: 'ATTENDEE',
    variant: 'success',
    icon: Ticket,
    points: [
      'Discover approved conferences, workshops, concerts, and networking nights',
      'Instant ticket booking with live seat availability tracking',
      'Manage reservations and cancel tickets anytime from My Bookings',
    ],
  },
  {
    role: 'For Organizers',
    badge: 'ORGANIZER',
    variant: 'primary',
    icon: Award,
    points: [
      'Publish events with custom cover uploads, agendas, and pricing',
      'Monitor real-time ticket sales, capacity progress, and revenue KPIs',
      'Manage attendee bookings directly inside the Organizer Workspace',
    ],
  },
  {
    role: 'For Administrators',
    badge: 'ADMIN',
    variant: 'danger',
    icon: Users,
    points: [
      'Review and approve/reject organizer submissions before public listing',
      'Assign RBAC roles and protect accounts with self-guard controls',
      'Oversee platform-wide bookings, featured events, and analytics',
    ],
  },
];

export default function AboutPage() {
  const { openAuthModal } = useAuth();
  return (
    <>
      {/* Dark Hero Header */}
      <section className="page-hero-dark">
        <div className="container">
          <Badge variant="secondary">
            <Sparkles size={12} /> About EventFlow
          </Badge>
          <h1>Connecting communities through unforgettable live experiences.</h1>
          <p>
            EventFlow is a modern event management and ticketing platform built to make discovering,
            booking, and hosting events seamless across Sri Lanka and beyond.
          </p>
        </div>
      </section>

      {/* Story Split Section */}
      <section className="section">
        <div className="container">
          <div className="split-showcase">
            <div>
              <span className="eyebrow-light">Our Story</span>
              <h2 className="split-heading">
                Built to eliminate the chaos of managing live events.
              </h2>
              <p className="split-text">
                Planning a conference, university summit, or music festival shouldn&apos;t rely on
                scattered spreadsheets and manual messages. EventFlow brings event discovery,
                seat-tracked ticket booking, organizer analytics, and admin moderation into one
                clean, fast platform.
              </p>
              <p className="split-text" style={{ marginTop: 14 }}>
                Engineered with a modern React frontend and ready for a Spring Boot + JWT REST
                backend, EventFlow scales smoothly from campus workshops to full-scale national
                summits.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                <Link to="/events" className="btn btn-primary">
                  Explore Events
                  <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn btn-secondary">
                  Contact Our Team
                </Link>
              </div>
            </div>

            <div className="showcase-media-card">
              <img
                src={aboutTeamImg}
                alt="EventFlow team collaborating in a modern studio"
                className="showcase-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section
        className="section"
        style={{
          padding: '44px 0',
          background: 'var(--color-surface)',
          borderBlock: '1px solid var(--color-border)',
        }}
      >
        <div className="container">
          <div className="stats-grid" style={{ marginBottom: 0 }}>
            {STATS.map((stat) => (
              <div key={stat.label} className="about-stat-item">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Our Core Values</h2>
              <p>The principles that guide every feature we design and ship.</p>
            </div>
          </div>
          <div className="features-grid">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="feature-card">
                <div className="feature-icon">
                  <Icon size={22} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Ecosystem Showcase */}
      <section
        className="section"
        style={{
          background: 'var(--color-surface)',
          borderBlock: '1px solid var(--color-border)',
        }}
      >
        <div className="container">
          <div className="section-header">
            <div>
              <h2>One Platform. Three Tailored Workspaces.</h2>
              <p>Purpose-built experiences for attendees, organizers, and administrators.</p>
            </div>
          </div>

          <div className="features-grid">
            {ROLE_CARDS.map(({ role, badge, variant, icon: Icon, points }) => (
              <div key={role} className="card card-padded role-overview-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <span className="feature-icon" style={{ marginBottom: 0 }}>
                    <Icon size={20} />
                  </span>
                  <Badge variant={variant}>{badge}</Badge>
                </div>
                <h3 style={{ fontSize: 18, marginBottom: 12 }}>{role}</h3>
                <ul className="role-checklist">
                  {points.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={16} color="var(--color-success)" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organizer Spotlight CTA */}
      <section className="section">
        <div className="container">
          <div className="split-showcase reverse">
            <div className="showcase-media-card">
              <img
                src={organizerStageImg}
                alt="Event organizer reviewing stage setup with tablet"
                className="showcase-img"
              />
            </div>
            <div>
              <span className="eyebrow-light">
                <Target size={13} /> Our Vision
              </span>
              <h2 className="split-heading">Empowering the next wave of event creators.</h2>
              <p className="split-text">
                Whether you&apos;re organizing a 40-seat coding bootcamp or a 2,000-guest outdoor
                festival, EventFlow gives you professional tools without enterprise complexity.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="btn btn-primary"
                >
                  Become an Organizer
                  <ArrowRight size={16} />
                </button>
                <Link to="/faq" className="btn btn-secondary">
                  Read Help Center
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
