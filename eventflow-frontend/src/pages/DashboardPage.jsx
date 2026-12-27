import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  DollarSign,
  Ticket,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';
import { bookingService } from '../services/bookingService';
import { eventService } from '../services/eventService';
import { formatCurrency, formatDate, getApprovalBadgeVariant } from '../utils/formatters';

export default function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    const eventsPromise = isAdmin
      ? eventService.getAll()
      : eventService.getByOrganizer(user.id);

    Promise.all([eventsPromise, bookingService.getAll()])
      .then(([evtData, bkgData]) => {
        if (!active) return;
        setEvents(evtData);
        if (isAdmin) {
          setBookings(bkgData);
        } else {
          const eventIds = new Set(evtData.map((e) => String(e.id)));
          setBookings(bkgData.filter((b) => eventIds.has(String(b.eventId))));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [user, isAdmin]);

  const totalTicketsSold = events.reduce((sum, e) => sum + (e.sold || 0), 0);
  const totalCapacity = events.reduce((sum, e) => sum + (e.capacity || 0), 0);
  const totalRevenue = events.reduce((sum, e) => sum + (e.sold || 0) * (e.price || 0), 0);
  const fillRate = totalCapacity ? Math.round((totalTicketsSold / totalCapacity) * 100) : 0;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800 }}>
            {isAdmin ? 'All Events Overview' : 'Organizer Dashboard'}
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>
            {isAdmin
              ? 'Platform-wide ticket sales and capacity metrics across all organizers.'
              : 'Track your own events, approval status, ticket sales, and attendee bookings.'}
          </p>
        </div>
        <Link to="/dashboard/events" className="btn btn-primary btn-sm">
          {isAdmin ? 'Create / Edit Events' : 'Manage My Events'}
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <span>{isAdmin ? 'Total Events' : 'My Events'}</span>
            <span
              className="stat-icon"
              style={{ background: 'var(--color-primary-soft)', color: 'var(--color-primary)' }}
            >
              <Calendar size={18} />
            </span>
          </div>
          <div className="stat-card-value">{events.length}</div>
          <div className="stat-card-trend">
            {events.filter((e) => e.approvalStatus === 'PENDING').length} pending approval
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span>Tickets Sold</span>
            <span
              className="stat-icon"
              style={{ background: 'var(--color-secondary-soft)', color: 'var(--color-secondary)' }}
            >
              <Ticket size={18} />
            </span>
          </div>
          <div className="stat-card-value">{totalTicketsSold.toLocaleString()}</div>
          <div className="stat-card-trend">Out of {totalCapacity.toLocaleString()} seats</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span>Gross Revenue</span>
            <span
              className="stat-icon"
              style={{ background: 'var(--color-success-soft)', color: 'var(--color-success)' }}
            >
              <DollarSign size={18} />
            </span>
          </div>
          <div className="stat-card-value">{formatCurrency(totalRevenue)}</div>
          <div className="stat-card-trend">Estimated ticket sales</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span>Average Fill Rate</span>
            <span
              className="stat-icon"
              style={{ background: 'var(--color-warning-soft)', color: 'var(--color-warning)' }}
            >
              <TrendingUp size={18} />
            </span>
          </div>
          <div className="stat-card-value">{fillRate}%</div>
          <div className="stat-card-trend">Across listed events</div>
        </div>
      </div>

      {/* Event Capacity Overview Table */}
      <div className="card" style={{ marginBottom: 24, overflow: 'hidden' }}>
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ fontSize: 17, fontWeight: 700 }}>Event Performance</h2>
          <Link to="/dashboard/events" className="btn btn-ghost btn-sm">
            View All
          </Link>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Status</th>
                <th>Price</th>
                <th>Sales Progress</th>
              </tr>
            </thead>
            <tbody>
              {events.slice(0, 5).map((event) => {
                const pct = Math.min(100, Math.round(((event.sold || 0) / event.capacity) * 100));
                return (
                  <tr key={event.id}>
                    <td>
                      <strong style={{ color: 'var(--color-dark)' }}>{event.title}</strong>
                      <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                        {event.venue}
                      </div>
                    </td>
                    <td>{formatDate(event.date)}</td>
                    <td>
                      <Badge variant={getApprovalBadgeVariant(event.approvalStatus)}>
                        {event.approvalStatus}
                      </Badge>
                    </td>
                    <td>{formatCurrency(event.price)}</td>
                    <td style={{ minWidth: 160 }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: 12,
                          marginBottom: 5,
                        }}
                      >
                        <span>
                          {event.sold || 0}/{event.capacity}
                        </span>
                        <strong>{pct}%</strong>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Users size={18} color="var(--color-primary)" />
          <h2 style={{ fontSize: 17, fontWeight: 700 }}>
            {isAdmin ? 'Recent Bookings' : 'Recent Attendee Bookings (Your Events)'}
          </h2>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Attendee</th>
                <th>Event</th>
                <th>Tickets</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    No bookings recorded yet.
                  </td>
                </tr>
              ) : (
                bookings.slice(0, 6).map((b) => (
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
                    <td>{b.quantity}</td>
                    <td>{formatCurrency(b.totalPrice)}</td>
                    <td>
                      <Badge variant={b.status === 'CONFIRMED' ? 'success' : 'danger'}>
                        {b.status}
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
