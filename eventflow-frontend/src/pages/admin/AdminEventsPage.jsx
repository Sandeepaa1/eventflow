import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Eye, Star, Trash2, XCircle } from 'lucide-react';
import Badge from '../../components/common/Badge';
import ConfirmModal from '../../components/common/ConfirmModal';
import EventDetailsModal from '../../components/common/EventDetailsModal';
import Toast from '../../components/common/Toast';
import { eventService } from '../../services/eventService';
import {
  formatCurrency,
  formatDate,
  getApprovalBadgeVariant,
  getCategoryBadgeVariant,
} from '../../utils/formatters';

const STATUS_FILTERS = ['ALL', 'PENDING', 'APPROVED', 'REJECTED'];

export default function AdminEventsPage() {
  const [events, setEvents] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [viewingEvent, setViewingEvent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    let active = true;
    eventService.getAll().then((data) => {
      if (active) setEvents(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const refresh = async () => {
    const data = await eventService.getAll();
    setEvents(data);
  };

  const handleStatus = async (id, status) => {
    const updatedEvent = await eventService.updateApprovalStatus(id, status);
    await refresh();
    if (viewingEvent && String(viewingEvent.id) === String(id)) {
      setViewingEvent(updatedEvent);
    }
    showToast(`Event marked as ${status}.`, status === 'REJECTED' ? 'error' : 'success');
  };

  const handleToggleFeatured = async (id) => {
    await eventService.toggleFeatured(id);
    await refresh();
    showToast('Featured status updated.', 'success');
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await eventService.remove(deleteTarget.id);
      if (viewingEvent && String(viewingEvent.id) === String(deleteTarget.id)) {
        setViewingEvent(null);
      }
      setDeleteTarget(null);
      await refresh();
      showToast('Event deleted permanently.', 'success');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = useMemo(() => {
    if (statusFilter === 'ALL') return events;
    return events.filter((e) => e.approvalStatus === statusFilter);
  }, [events, statusFilter]);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>Event Approvals &amp; Moderation</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>
          Approve organizer submissions before they appear publicly, feature top events, or remove
          policy-violating listings.
        </p>
      </div>

      <div className="filter-chips">
        {STATUS_FILTERS.map((s) => (
          <button
            key={s}
            type="button"
            className={`chip ${statusFilter === s ? 'active' : ''}`}
            onClick={() => setStatusFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Category</th>
                <th>Organizer</th>
                <th>Date</th>
                <th>Price</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((event) => (
                <tr key={event.id}>
                  <td>
                    <strong style={{ color: 'var(--color-dark)' }}>{event.title}</strong>
                    <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                      {event.venue}
                    </div>
                  </td>
                  <td>
                    <Badge variant={getCategoryBadgeVariant(event.category)}>
                      {event.category}
                    </Badge>
                  </td>
                  <td>{event.organizer}</td>
                  <td>{formatDate(event.date)}</td>
                  <td>{formatCurrency(event.price)}</td>
                  <td>
                    <Badge variant={getApprovalBadgeVariant(event.approvalStatus)}>
                      {event.approvalStatus}
                    </Badge>
                  </td>
                  <td>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
                      {event.approvalStatus !== 'APPROVED' && (
                        <button
                          type="button"
                          className="icon-btn"
                          title="Approve event"
                          style={{ color: 'var(--color-success-text)' }}
                          onClick={() => handleStatus(event.id, 'APPROVED')}
                        >
                          <CheckCircle2 size={16} />
                        </button>
                      )}
                      {event.approvalStatus !== 'REJECTED' && (
                        <button
                          type="button"
                          className="icon-btn danger"
                          title="Reject event"
                          onClick={() => handleStatus(event.id, 'REJECTED')}
                        >
                          <XCircle size={16} />
                        </button>
                      )}
                      <button
                        type="button"
                        className="icon-btn"
                        title={event.featured ? 'Remove from featured' : 'Mark as featured'}
                        style={{
                          color: event.featured ? 'var(--color-warning)' : 'var(--color-text-muted)',
                        }}
                        onClick={() => handleToggleFeatured(event.id)}
                      >
                        <Star size={16} fill={event.featured ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        title="View event details"
                        onClick={() => setViewingEvent(event)}
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn danger"
                        title="Delete event"
                        onClick={() => setDeleteTarget(event)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <EventDetailsModal
        event={viewingEvent}
        onClose={() => setViewingEvent(null)}
        onApprove={(id) => handleStatus(id, 'APPROVED')}
        onReject={(id) => handleStatus(id, 'REJECTED')}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Event?"
        itemName={deleteTarget?.title}
        description="This will permanently remove the event from the platform. This action cannot be undone."
        confirmLabel="Delete Event"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <Toast toast={toast} />
    </div>
  );
}
