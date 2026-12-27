import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Ticket,
  Users,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Badge from '../components/common/Badge';
import Toast from '../components/common/Toast';
import { useAuth } from '../context/AuthContext';
import { bookingService } from '../services/bookingService';
import { eventService } from '../services/eventService';
import { formatCurrency, formatDate, getCategoryBadgeVariant } from '../utils/formatters';

export default function EventDetailsPage() {
  const { id } = useParams();
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [attendeeName, setAttendeeName] = useState(user?.name || '');
  const [attendeeEmail, setAttendeeEmail] = useState(user?.email || '');
  const [submitting, setSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let active = true;
    eventService
      .getById(id)
      .then((data) => {
        if (active) setEvent(data);
      })
      .catch(() => {
        if (active) setEvent(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  if (loading) {
    return (
      <div className="container section">
        <div className="card card-padded" style={{ textAlign: 'center', padding: 56 }}>
          Loading event details...
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h3>Event not found</h3>
          <p>This event may have been removed or the link is incorrect.</p>
          <Link to="/events" className="btn btn-primary btn-sm">
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const seatsLeft = Math.max(0, event.capacity - (event.sold || 0));
  const soldPct = Math.min(100, Math.round(((event.sold || 0) / event.capacity) * 100));
  const totalAmount = event.price * quantity;

  const handleBook = async (e) => {
    e.preventDefault();
    if (!attendeeName.trim() || !attendeeEmail.trim()) {
      showToast('Please enter attendee name and email.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const booking = await bookingService.create({
        event,
        user,
        quantity,
        attendeeName,
        attendeeEmail,
      });
      setBookingConfirmed(booking);
      setEvent((prev) => ({ ...prev, sold: (prev.sold || 0) + quantity }));
      showToast('Tickets booked successfully!', 'success');
    } catch (err) {
      showToast(err.message || 'Booking failed.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section" style={{ paddingTop: 32 }}>
      <div className="container">
        <Link
          to="/events"
          className="btn btn-ghost btn-sm"
          style={{ marginBottom: 20, paddingLeft: 6 }}
        >
          <ArrowLeft size={16} />
          Back to Events
        </Link>

        <div className="details-layout">
          {/* Left Content */}
          <div>
            <img src={event.image} alt={event.title} className="details-hero-img" />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              <Badge variant={getCategoryBadgeVariant(event.category)}>{event.category}</Badge>
              {event.featured && <Badge variant="success">Featured Event</Badge>}
              {seatsLeft === 0 && <Badge variant="danger">Sold Out</Badge>}
            </div>

            <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 800 }}>
              {event.title}
            </h1>
            <p style={{ color: 'var(--color-text-muted)', marginTop: 6, fontSize: 14.5 }}>
              Hosted by <strong style={{ color: 'var(--color-dark)' }}>{event.organizer}</strong>
            </p>

            <div className="details-meta-grid">
              <div className="details-meta-item">
                <span className="details-meta-icon">
                  <Calendar size={18} />
                </span>
                <div>
                  <small>Date</small>
                  <strong>{formatDate(event.date)}</strong>
                </div>
              </div>
              <div className="details-meta-item">
                <span className="details-meta-icon">
                  <Clock size={18} />
                </span>
                <div>
                  <small>Time</small>
                  <strong>{event.time}</strong>
                </div>
              </div>
              <div className="details-meta-item">
                <span className="details-meta-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <small>Venue</small>
                  <strong>{event.venue}</strong>
                </div>
              </div>
              <div className="details-meta-item">
                <span className="details-meta-icon">
                  <Users size={18} />
                </span>
                <div>
                  <small>Availability</small>
                  <strong>
                    {seatsLeft} / {event.capacity} seats left
                  </strong>
                </div>
              </div>
            </div>

            <div className="card card-padded" style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 19, marginBottom: 10 }}>About This Event</h2>
              <p style={{ color: 'var(--color-text)', lineHeight: 1.75 }}>{event.description}</p>
            </div>

            {event.agenda?.length > 0 && (
              <div className="card card-padded">
                <h2 style={{ fontSize: 19, marginBottom: 16 }}>Event Schedule</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {event.agenda.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        gap: 16,
                        paddingBottom: idx < event.agenda.length - 1 ? 14 : 0,
                        borderBottom:
                          idx < event.agenda.length - 1 ? '1px solid var(--color-border)' : 'none',
                      }}
                    >
                      <span
                        style={{
                          minWidth: 88,
                          fontSize: 13,
                          fontWeight: 700,
                          color: 'var(--color-primary)',
                        }}
                      >
                        {item.time}
                      </span>
                      <span style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--color-dark)' }}>
                        {item.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Booking Panel */}
          <aside className="booking-panel">
            <div className="card card-padded">
              {bookingConfirmed ? (
                <div style={{ textAlign: 'center', padding: '12px 0' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      background: 'var(--color-success-soft)',
                      color: 'var(--color-success)',
                      marginBottom: 14,
                    }}
                  >
                    <CheckCircle2 size={30} />
                  </div>
                  <h2 style={{ fontSize: 21, marginBottom: 6 }}>Booking Confirmed!</h2>
                  <p style={{ fontSize: 13.5, color: 'var(--color-text-muted)', marginBottom: 16 }}>
                    Reference ID:{' '}
                    <strong style={{ color: 'var(--color-dark)' }}>{bookingConfirmed.id}</strong>
                  </p>

                  <div
                    style={{
                      textAlign: 'left',
                      background: 'var(--color-bg)',
                      padding: 14,
                      borderRadius: 'var(--radius-md)',
                      marginBottom: 18,
                      fontSize: 13.5,
                    }}
                  >
                    <div className="summary-row">
                      <span>Tickets</span>
                      <strong>{bookingConfirmed.quantity}x</strong>
                    </div>
                    <div className="summary-row">
                      <span>Total Paid</span>
                      <strong>{formatCurrency(bookingConfirmed.totalPrice)}</strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {isAuthenticated ? (
                      <button
                        type="button"
                        className="btn btn-primary btn-block"
                        onClick={() => navigate('/my-bookings')}
                      >
                        View My Bookings
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openAuthModal('login')}
                        className="btn btn-primary btn-block"
                      >
                        Sign In to Track Bookings
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-secondary btn-block"
                      onClick={() => setBookingConfirmed(null)}
                    >
                      Book More Tickets
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBook}>
                  <div className="booking-price-row">
                    <div>
                      <span style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                        Ticket Price
                      </span>
                      <div className="price-big">{formatCurrency(event.price)}</div>
                    </div>
                    <Badge variant={seatsLeft > 0 ? 'success' : 'danger'}>
                      {seatsLeft > 0 ? `${seatsLeft} left` : 'Sold Out'}
                    </Badge>
                  </div>

                  <div style={{ marginBottom: 18 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 12.5,
                        color: 'var(--color-text-muted)',
                        marginBottom: 6,
                      }}
                    >
                      <span>Seats filled</span>
                      <span>{soldPct}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-bar-fill" style={{ width: `${soldPct}%` }} />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: 14 }}>
                    <label className="form-label">Ticket Quantity</label>
                    <div className="qty-control">
                      <button
                        type="button"
                        disabled={quantity <= 1}
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      >
                        −
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        disabled={quantity >= Math.min(10, seatsLeft)}
                        onClick={() => setQuantity((q) => Math.min(Math.min(10, seatsLeft), q + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: 14 }}>
                    <label className="form-label" htmlFor="attendeeName">
                      Full Name
                    </label>
                    <input
                      id="attendeeName"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Kasun Perera"
                      value={attendeeName}
                      onChange={(e) => setAttendeeName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 18 }}>
                    <label className="form-label" htmlFor="attendeeEmail">
                      Email Address
                    </label>
                    <input
                      id="attendeeEmail"
                      type="email"
                      className="form-input"
                      placeholder="you@example.com"
                      value={attendeeEmail}
                      onChange={(e) => setAttendeeEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div style={{ marginBottom: 18 }}>
                    <div className="summary-row">
                      <span style={{ color: 'var(--color-text-muted)' }}>
                        {formatCurrency(event.price)} × {quantity}
                      </span>
                      <span>{formatCurrency(totalAmount)}</span>
                    </div>
                    <div className="summary-row">
                      <span style={{ color: 'var(--color-text-muted)' }}>Booking Fee</span>
                      <span style={{ color: 'var(--color-success-text)', fontWeight: 600 }}>
                        Free
                      </span>
                    </div>
                    <div className="summary-row total">
                      <span>Total</span>
                      <span>{formatCurrency(totalAmount)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg btn-block"
                    disabled={seatsLeft === 0 || submitting}
                  >
                    <Ticket size={18} />
                    {seatsLeft === 0
                      ? 'Sold Out'
                      : submitting
                        ? 'Processing...'
                        : 'Confirm Booking'}
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </div>

      <Toast toast={toast} />
    </section>
  );
}
