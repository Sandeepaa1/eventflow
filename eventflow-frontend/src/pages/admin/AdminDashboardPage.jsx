import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  DollarSign,
  ShieldCheck,
  Ticket,
  Users,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Toast from '../../components/common/Toast';
import { bookingService } from '../../services/bookingService';
import { eventService } from '../../services/eventService';
import { userService } from '../../services/userService';
import {
  formatCurrency,
  formatDate,
  getApprovalBadgeVariant,
  getRoleBadgeVariant,
} from '../../utils/formatters';

export default function AdminDashboardPage() {
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    let active = true;
    Promise.all([userService.getAll(), eventService.getAll(), bookingService.getAll()]).then(
      ([usr, evt, bkg]) => {
        if (!active) return;
        setUsers(usr);
        setEvents(evt);
        setBookings(bkg);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  const handleModerate = async (eventId, status) => {
    try {
      await eventService.updateApprovalStatus(eventId, status);
      const updated = await eventService.getAll();
      setEvents(updated);
      showToast(
        status === 'APPROVED' ? 'Event approved and published!' : 'Event rejected.',
        status === 'APPROVED' ? 'success' : 'error'
      );
    } catch (err) {
      showToast(err.message || 'Action failed.', 'error');
    }
  };

  const pendingEvents = events.filter((e) => e.approvalStatus === 'PENDING');
  const organizerCount = users.filter((u) => u.role === 'ORGANIZER').length;
  const totalRevenue = events
    .filter((e) => e.approvalStatus === 'APPROVED')
    .reduce((sum, e) => sum + (e.sold || 0) * (e.price || 0), 0);
  const confirmedBookings = bookings.filter((b) => b.status === 'CONFIRMED').length;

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
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 26, fontWeight: 800 }}>Admin Control Center</h1>
            <Badge variant="danger">
              <ShieldCheck size={12} /> ADMIN
            </Badge>
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>
            Oversee users, role permissions, event approvals, and platform-wide bookings.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/admin/users" className="btn btn-secondary btn-sm">
            Manage Users
          </Link>
          <Link to="/admin/events" className="btn btn-primary btn-sm">
            Review Events
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-top">
            <span>Total Users</span>
            <span
              className="stat-icon"
              style={{ background: 'var(--color-primary-soft)', color: 'var(--color-primary)' }}
            >
              <Users size={18} />
            </span>
          </div>
          <div className="stat-card-value">{users.length}</div>
          <div className="stat-card-trend">{organizerCount} organizers registered</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span>Pending Approvals</span>
            <span
              className="stat-icon"
              style={{ background: 'var(--color-warning-soft)', color: 'var(--color-warning)' }}
            >
              <CalendarClock size={18} />
            </span>
          </div>
          <div className="stat-card-value">{pendingEvents.length}</div>
          <div
            className="stat-card-trend"
            style={{
              color:
                pendingEvents.length > 0
                  ? 'var(--color-warning-text)'
                  : 'var(--color-success-text)',
            }}
          >
            {pendingEvents.length > 0 ? 'Needs admin review' : 'All caught up'}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span>Confirmed Bookings</span>
            <span
              className="stat-icon"
              style={{ background: 'var(--color-secondary-soft)', color: 'var(--color-secondary)' }}
            >
              <Ticket size={18} />
            </span>
          </div>
          <div className="stat-card-value">{confirmedBookings}</div>
          <div className="stat-card-trend">{bookings.length} total records</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-top">
            <span>Platform Revenue</span>
            <span
              className="stat-icon"
              style={{ background: 'var(--color-success-soft)', color: 'var(--color-success)' }}
            >
              <DollarSign size={18} />
            </span>
          </div>
          <div className="stat-card-value">{formatCurrency(totalRevenue)}</div>
          <div className="stat-card-trend">Approved events gross sales</div>
        </div>
      </div>

      {/* Pending Event Approvals Queue */}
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
          <h2 style={{ fontSize: 17, fontWeight: 700 }}>
            Event Approval Queue ({pendingEvents.length})
          </h2>
          <Link to="/admin/events" className="btn btn-ghost btn-sm">
            All Events
          </Link>
        </div>
        {pendingEvents.length === 0 ? (
          <div style={{ padding: 28, textAlign: 'center', color: 'var(--color-text-muted)' }}>
            No pending events waiting for approval.
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Organizer</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Moderation</th>
                </tr>
              </thead>
              <tbody>
                {pendingEvents.map((event) => (
                  <tr key={event.id}>
                    <td>
                      <strong style={{ color: 'var(--color-dark)' }}>{event.title}</strong>
                      <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                        {event.venue} · {formatCurrency(event.price)}
                      </div>
                    </td>
                    <td>{event.organizer}</td>
                    <td>{formatDate(event.date)}</td>
                    <td>
                      <Badge variant={getApprovalBadgeVariant(event.approvalStatus)}>
                        {event.approvalStatus}
                      </Badge>
                    </td>
                    <td>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                        <button
                          type="button"
                          className="btn btn-soft btn-sm"
                          style={{
                            background: 'var(--color-success-soft)',
                            color: 'var(--color-success-text)',
                          }}
                          onClick={() => handleModerate(event.id, 'APPROVED')}
                        >
                          <CheckCircle2 size={15} />
                          Approve
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger-soft btn-sm"
                          onClick={() => handleModerate(event.id, 'REJECTED')}
                        >
                          <XCircle size={15} />
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Users */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ fontSize: 17, fontWeight: 700 }}>Registered Users &amp; Roles</h2>
          <Link to="/admin/users" className="btn btn-ghost btn-sm">
            Manage Roles
          </Link>
        </div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Account Status</th>
              </tr>
            </thead>
            <tbody>
              {users.slice(0, 5).map((u) => (
                <tr key={u.id}>
                  <td>
                    <strong style={{ color: 'var(--color-dark)' }}>{u.name}</strong>
                  </td>
                  <td>{u.email}</td>
                  <td>
                    <Badge variant={getRoleBadgeVariant(u.role)}>{u.role}</Badge>
                  </td>
                  <td>
                    <Badge variant={u.status === 'ACTIVE' ? 'success' : 'danger'}>
                      {u.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Toast toast={toast} />
    </div>
  );
}
