import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../components/common/Badge';
import Toast from '../components/common/Toast';
import { useAuth } from '../context/AuthContext';

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    title: 'Email Support',
    value: 'hello@eventflow.lk',
    detail: 'We usually reply within 4 business hours.',
  },
  {
    icon: Phone,
    title: 'Phone & WhatsApp',
    value: '+94 11 234 5678',
    detail: 'Direct assistance for event bookings & hosts.',
  },
  {
    icon: MapPin,
    title: 'Colombo Office',
    value: 'Level 8, Galle Road, Colombo 03',
    detail: 'Sri Lanka (By appointment).',
  },
  {
    icon: Clock,
    title: 'Support Hours',
    value: 'Mon – Sat · 8:30 AM – 6:30 PM',
    detail: '24/7 live monitoring on event days.',
  },
];

export default function ContactPage() {
  const { openAuthModal } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'General Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Your message has been received. We will contact you soon!', 'success');
  };

  return (
    <>
      <section className="page-hero-dark">
        <div className="container">
          <Badge variant="secondary">Contact &amp; Support</Badge>
          <h1>We&apos;re here to help your event succeed.</h1>
          <p>
            Have a question about a ticket booking, hosting your first conference, or partnering
            with EventFlow? Reach out to our Colombo team anytime.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-channels-grid">
            {CONTACT_CHANNELS.map(({ icon: Icon, title, value, detail }) => (
              <div key={title} className="card card-padded contact-info-card">
                <span className="feature-icon" style={{ marginBottom: 12 }}>
                  <Icon size={20} />
                </span>
                <h3>{title}</h3>
                <strong style={{ color: 'var(--color-dark)', fontSize: 14.5 }}>{value}</strong>
                <p>{detail}</p>
              </div>
            ))}
          </div>

          <div className="contact-main-grid">
            <div className="card card-padded" style={{ padding: 32 }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '36px 12px' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      background: 'var(--color-success-soft)',
                      color: 'var(--color-success)',
                      marginBottom: 16,
                    }}
                  >
                    <CheckCircle2 size={30} />
                  </div>
                  <h2 style={{ fontSize: 22, marginBottom: 8 }}>Message Sent!</h2>
                  <p
                    style={{
                      color: 'var(--color-text-muted)',
                      maxWidth: 420,
                      margin: '0 auto 22px',
                    }}
                  >
                    Thanks for reaching out, <strong>{form.name}</strong>. Our support team will
                    follow up at <strong>{form.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', topic: 'General Inquiry', message: '' });
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: 22 }}>
                    <h2 style={{ fontSize: 22, marginBottom: 6 }}>Send Us a Message</h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>
                      Tell us how we can help and we&apos;ll route your request to the right team.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
                  >
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label" htmlFor="contactName">
                          Full Name
                        </label>
                        <input
                          id="contactName"
                          type="text"
                          className="form-input"
                          placeholder="e.g. Kasun Silva"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label" htmlFor="contactEmail">
                          Email Address
                        </label>
                        <input
                          id="contactEmail"
                          type="email"
                          className="form-input"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contactTopic">
                        Topic
                      </label>
                      <select
                        id="contactTopic"
                        className="form-select"
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      >
                        <option>General Inquiry</option>
                        <option>Ticket Booking Support</option>
                        <option>Hosting &amp; Organizer Onboarding</option>
                        <option>Refund or Cancellation Request</option>
                        <option>Technical / API Partnership</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contactMessage">
                        Message
                      </label>
                      <textarea
                        id="contactMessage"
                        className="form-textarea"
                        style={{ minHeight: 130 }}
                        placeholder="Share details about your inquiry or booking reference ID..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        required
                      />
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg">
                      <Send size={17} />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="card card-padded">
                <div className="feature-icon" style={{ marginBottom: 14 }}>
                  <HelpCircle size={22} />
                </div>
                <h3 style={{ fontSize: 18, marginBottom: 6 }}>Looking for quick answers?</h3>
                <p style={{ fontSize: 14, color: 'var(--color-text-muted)', marginBottom: 16 }}>
                  Check our Help Center for instant guides on booking tickets, cancellations,
                  event approvals, and organizer tools.
                </p>
                <Link to="/faq" className="btn btn-soft btn-sm">
                  Visit FAQ &amp; Help Center
                </Link>
              </div>

              <div className="card card-padded" style={{ background: 'var(--color-primary-soft)', borderColor: 'var(--color-primary-border)' }}>
                <div className="feature-icon" style={{ background: '#fff', marginBottom: 14 }}>
                  <MessageSquare size={22} />
                </div>
                <h3 style={{ fontSize: 18, marginBottom: 6 }}>Want to host with EventFlow?</h3>
                <p style={{ fontSize: 14, color: 'var(--color-text)', marginBottom: 16 }}>
                  Create an Organizer account in under a minute and submit your first event for
                  quick admin approval.
                </p>
                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="btn btn-primary btn-sm"
                >
                  Create Organizer Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Toast toast={toast} />
    </>
  );
}
