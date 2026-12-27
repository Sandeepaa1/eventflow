import { useEffect, useState } from 'react';
import { Calendar, MapPin, Ticket, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../components/common/Badge';
import ConfirmModal from '../components/common/ConfirmModal';
import Toast from '../components/common/Toast';
import { useAuth } from '../context/AuthContext';
import { bookingService } from '../services/bookingService';
import { formatCurrency, formatDate } from '../utils/formatters';

export default function MyBookingsPage() {
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(Boolean(user));
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    if (!user) return;
    let active = true;
    bookingService
      .getByUser(user.id)
      .then((data) => {
        if (active) setBookings(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return;
    setCancelling(true);
    try {
      await bookingService.cancel(cancelTarget.id);
      setCancelTarget(null);
      if (user) {
        const data = await bookingService.getByUser(user.id);
        setBookings(data);
      }
      showToast('Booking cancelled and seats released.', 'success');
    } catch (err) {
      showToast(err.message || 'Could not cancel booking.', 'error');
    } finally {
      setCancelling(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">
              <Ticket size={26} />
            </div>
            <h3>Sign in to view your bookings</h3>
            <p>Track all your upcoming tickets, reference numbers, and event schedules.</p>
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="btn btn-primary btn-sm"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>My Bookings</h1>
          <p>Manage your reserved tickets and upcoming event passes.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="container">
          {loading ? (
            <div className="card card-padded" style={{ textAlign: 'center', padding: 48 }}>
              Loading bookings...
            </div>
          ) : bookings.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Ticket size={26} />
              </div>
              <h3>No bookings yet</h3>
              <p>Explore upcoming events and reserve your first seat in seconds.</p>
              <Link to="/events" className="btn btn-primary btn-sm">
                Explore Events
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {bookings.map((booking) => (
                <div key={booking.id} className="booking-card">
                  <img
                    src={booking.eventImage}
                    alt={booking.eventTitle}
                    className="booking-thumb"
                  />
                  <div className="booking-info">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                      <Badge
                        variant={booking.status === 'CONFIRMED' ? 'success' : 'danger'}
                      >
                        {booking.status}
                      </Badge>
                      <Badge variant="neutral">{booking.id}</Badge>
                    </div>
                    <h3 style={{ fontSize: 18, marginBottom: 6 }}>
                      <Link to={`/events/${booking.eventId}`}>{booking.eventTitle}</Link>
                    </h3>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 16,
                        fontSize: 13,
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <Calendar size={14} />
                        {formatDate(booking.eventDate)} · {booking.eventTime}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <MapPin size={14} />
                        {booking.eventVenue}
                      </span>
                    </div>
                  </div>
                  <div className="booking-actions">
                    <div style={{ textAlign: 'right' }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: 17,
                          fontWeight: 800,
                          color: 'var(--color-dark)',
                        }}
                      >
                        {formatCurrency(booking.totalPrice)}
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                        {booking.quantity} ticket{booking.quantity === 1 ? '' : 's'}
                      </div>
                    </div>
                    {booking.status === 'CONFIRMED' && (
                      <button
                        type="button"
                        className="btn btn-danger-soft btn-sm"
                        onClick={() => setCancelTarget(booking)}
                      >
                        <XCircle size={15} />
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <ConfirmModal
        open={Boolean(cancelTarget)}
        title="Cancel Your Booking?"
        itemName={cancelTarget?.eventTitle}
        description="Your reserved seats will be released immediately and this booking will be marked as cancelled."
        confirmLabel="Cancel Booking"
        cancelLabel="Keep Ticket"
        icon="cancel"
        loading={cancelling}
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelTarget(null)}
      />

      <Toast toast={toast} />
    </>
  );
}
