import { useMemo, useState } from 'react';
import { ChevronDown, Mail, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../components/common/Badge';

const FAQ_CATEGORIES = ['All', 'Booking', 'Organizers', 'Accounts & Security'];

const FAQ_ITEMS = [
  {
    category: 'Booking',
    q: 'How do I book tickets for an event on EventFlow?',
    a: 'Browse the Explore Events page, open any approved event, select your ticket quantity, enter your attendee details, and click Confirm Booking. Your reservation reference ID is generated immediately.',
  },
  {
    category: 'Booking',
    q: 'Can I cancel my booking after confirmation?',
    a: 'Yes. Sign in, open My Bookings from the top navigation bar, and click Cancel next to your confirmed ticket. After confirming in the popup dialog, the reserved seats are released back to the event immediately.',
  },
  {
    category: 'Booking',
    q: 'Are there any extra booking fees for attendees?',
    a: 'EventFlow displays transparent pricing directly on each event page with zero hidden booking fees during checkout.',
  },
  {
    category: 'Organizers',
    q: 'How do I publish an event as an organizer?',
    a: 'Create an account with the Organizer role, open your Dashboard, go to My Events, and click New Event. Upload a cover image, add event details, and submit. Once reviewed and approved by an Admin, your event goes live publicly.',
  },
  {
    category: 'Organizers',
    q: 'Why does my new event show PENDING status?',
    a: 'To keep EventFlow safe and high quality, organizer submissions enter the Admin approval queue before appearing on the public Explore Events page. Admin-created events are published immediately.',
  },
  {
    category: 'Organizers',
    q: 'Can I upload a custom event banner image?',
    a: 'Yes. The Create / Edit Event modal lets you upload JPG, PNG, or WebP images directly from your computer, paste an external image URL, or pick from curated quick cover presets.',
  },
  {
    category: 'Accounts & Security',
    q: 'What user roles exist on EventFlow?',
    a: 'EventFlow uses Role-Based Access Control (RBAC) with three roles: ATTENDEE (discover and book events), ORGANIZER (create and manage own events and attendee bookings), and ADMIN (manage users, roles, event approvals, and platform-wide bookings).',
  },
  {
    category: 'Accounts & Security',
    q: 'Can someone sign up directly as an Admin?',
    a: 'No. For security, public registration only allows ATTENDEE or ORGANIZER accounts. Admin privileges can only be assigned by an existing administrator or seeded securely in the backend database.',
  },
];

export default function FaqPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesQuery =
        !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [search, category]);

  return (
    <>
      <section className="page-hero-dark">
        <div className="container">
          <Badge variant="secondary">Help Center</Badge>
          <h1>Frequently Asked Questions</h1>
          <p>Quick answers about ticket booking, hosting events, approvals, and account roles.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          <div className="filter-bar" style={{ marginBottom: 18 }}>
            <div className="input-with-icon filter-search">
              <Search size={18} className="input-icon" />
              <input
                type="text"
                className="form-input"
                placeholder="Search help articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-chips" style={{ marginBottom: 24 }}>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${category === cat ? 'active' : ''}`}
                onClick={() => {
                  setCategory(cat);
                  setOpenIndex(0);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="faq-list">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <h3>No matching questions found</h3>
                <p>Try a different keyword or reach out to our support team directly.</p>
                <Link to="/contact" className="btn btn-primary btn-sm">
                  Contact Support
                </Link>
              </div>
            ) : (
              filtered.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={18} className="faq-chevron" />
                    </button>
                    {isOpen && (
                      <div className="faq-answer">
                        <Badge variant="primary">{item.category}</Badge>
                        <p style={{ marginTop: 10 }}>{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="card card-padded faq-help-cta">
            <div>
              <h3 style={{ fontSize: 18, marginBottom: 4 }}>Still have a question?</h3>
              <p style={{ fontSize: 14, color: 'var(--color-text-muted)' }}>
                Our Colombo support team is happy to help with anything not covered above.
              </p>
            </div>
            <Link to="/contact" className="btn btn-primary btn-sm">
              <Mail size={15} />
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
