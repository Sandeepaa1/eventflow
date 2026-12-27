import { useEffect, useMemo, useState } from 'react';
import { Search, Ticket, XCircle } from 'lucide-react';
import Badge from '../components/common/Badge';
import ConfirmModal from '../components/common/ConfirmModal';
import Toast from '../components/common/Toast';
import { useAuth } from '../context/AuthContext';
import { bookingService } from '../services/bookingService';
import { eventService } from '../services/eventService';
import { formatCurrency, formatDate } from '../utils/formatters';

export default function OrganizerBookingsPage() {
  const { user, isAdmin } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState('');
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const loadBookings = async () => {
    if (!user) return;
    const allBookings = await bookingService.getAll();
    if (isAdmin) {
      setBookings(allBookings);
      return;
    }
    const myEvents = await eventService.getByOrganizer(user.id);
    const eventIds = new Set(myEvents.map((e) => String(e.id)));
    setBookings(allBookings.filter((b) => eventIds.has(String(b.eventId))));
  };

  useEffect(() => {
    if (!user) return;
    let active = true;
    Promise.all([
      bookingService.getAll(),
      isAdmin ? Promise.resolve([]) : eventService.getByOrganizer(user.id),
    ]).then(([allBookings, myEvents]) => {
      if (!active) return;
      if (isAdmin) {
        setBookings(allBookings);
      } else {
        const eventIds = new Set(myEvents.map((e) => String(e.id)));
        setBookings(allBookings.filter((b) => eventIds.has(String(b.eventId))));
      }
    });
    return () => {
      active = false;
    };
  }, [user, isAdmin]);

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return;
    setCancelling(true);
    try {
      await bookingService.cancel(cancelTarget.id);
      setCancelTarget(null);
      await loadBookings();
      showToast('Booking cancelled and seats released.', 'success');
    } catch (err) {
      showToast(err.message || 'Could not cancel booking.', 'error');
    } finally {
      setCancelling(false);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.id.toLowerCase().includes(q) ||
        b.attendeeName.toLowerCase().includes(q) ||
        b.attendeeEmail.toLowerCase().includes(q) ||
        b.eventTitle.toLowerCase().includes(q)
    );
  }, [bookings, search]);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>
          {isAdmin ? 'All Bookings' : 'Attendee Bookings'}
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>
          {isAdmin
            ? 'Manage ticket reservations across the entire platform.'
            : 'View and manage attendees who booked tickets for your events.'}
        </p>
      </div>

      <div className="filter-bar">
        <div className="input-with-icon filter-search">
          <Search size={18} className="input-icon" />
          <input
            type="text"
            className="form-input"
            placeholder="Search by booking ID, attendee, or event..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Attendee</th>
                <th>Event</th>
                <th>Event Date</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: 36 }}>
                    <Ticket
                      size={22}
                      color="var(--color-text-subtle)"
                      style={{ marginBottom: 6 }}
                    />
                    <div style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>
                      No matching bookings found.
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((b) => (
                  <tr key={b.id}>
                    <td>
                      <strong style={{ color: 'var(--color-dark)' }}>{b.id}</strong>
                    </td>
                    <td>
                      <div>{b.attendeeName}</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                        {b.attendeeEmail}
                      </div>
                    </td>
                    <td>{b.eventTitle}</td>
                    <td>{formatDate(b.eventDate)}</td>
                    <td>{b.quantity}</td>
                    <td>{formatCurrency(b.totalPrice)}</td>
                    <td>
                      <Badge variant={b.status === 'CONFIRMED' ? 'success' : 'danger'}>
                        {b.status}
                      </Badge>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      {b.status === 'CONFIRMED' ? (
                        <button
                          type="button"
                          className="btn btn-danger-soft btn-sm"
                          onClick={() => setCancelTarget(b)}
                        >
                          <XCircle size={14} />
                          Cancel
                        </button>
                      ) : (
                        <span style={{ fontSize: 12.5, color: 'var(--color-text-subtle)' }}>
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        open={Boolean(cancelTarget)}
        title="Cancel Booking?"
        itemName={cancelTarget ? `Booking ${cancelTarget.id}` : ''}
        description="The attendee's reservation will be cancelled and reserved seats will be released back to the event."
        confirmLabel="Cancel Booking"
        cancelLabel="Keep Booking"
        icon="cancel"
        loading={cancelling}
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelTarget(null)}
      />

      <Toast toast={toast} />
    </div>
  );
}
