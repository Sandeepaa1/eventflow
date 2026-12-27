import { useEffect } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  Edit3,
  MapPin,
  Star,
  Ticket,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  formatCurrency,
  formatDate,
  getApprovalBadgeVariant,
  getCategoryBadgeVariant,
} from '../../utils/formatters';
import Badge from './Badge';

export default function EventDetailsModal({
  event,
  onClose,
  onEdit,
  onApprove,
  onReject,
}) {
  useEffect(() => {
    if (!event) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  const sold = event.sold || 0;
  const capacity = event.capacity || 0;
  const seatsLeft = Math.max(0, capacity - sold);
  const fillPct = capacity ? Math.min(100, Math.round((sold / capacity) * 100)) : 0;
  const revenue = sold * (event.price || 0);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${event.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card modal-card-wide">
        <div className="modal-header" style={{ marginBottom: 14 }}>
          <h2 style={{ fontSize: 19 }}>Event Details</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close event details popup"
          >
            <X size={18} />
          </button>
        </div>

        {/* Cover Image + Badges */}
        <div className="detail-modal-hero">
          <img src={event.image} alt={event.title} className="detail-modal-img" />
          <div className="event-card-badges">
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <Badge variant={getCategoryBadgeVariant(event.category)}>{event.category}</Badge>
              <Badge variant={getApprovalBadgeVariant(event.approvalStatus)}>
                {event.approvalStatus}
              </Badge>
              {event.featured && (
                <Badge variant="warning">
                  <Star size={11} fill="currentColor" /> Featured
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Title & Organizer */}
        <div style={{ marginTop: 18, marginBottom: 16 }}>
          <h3 style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-dark)' }}>
            {event.title}
          </h3>
          <p style={{ fontSize: 13.5, color: 'var(--color-text-muted)', marginTop: 4 }}>
            Organized by <strong style={{ color: 'var(--color-dark)' }}>{event.organizer}</strong>
            {' · '}ID: #{event.id}
          </p>
        </div>

        {/* Info Grid */}
        <div className="details-meta-grid" style={{ margin: '0 0 18px' }}>
          <div className="details-meta-item">
            <span className="details-meta-icon">
              <Calendar size={17} />
            </span>
            <div>
              <small>Date</small>
              <strong>{formatDate(event.date)}</strong>
            </div>
          </div>
          <div className="details-meta-item">
            <span className="details-meta-icon">
              <Clock size={17} />
            </span>
            <div>
              <small>Start Time</small>
              <strong>{event.time}</strong>
            </div>
          </div>
          <div className="details-meta-item">
            <span className="details-meta-icon">
              <MapPin size={17} />
            </span>
            <div>
              <small>Venue</small>
              <strong>{event.venue}</strong>
            </div>
          </div>
          <div className="details-meta-item">
            <span className="details-meta-icon">
              <Ticket size={17} />
            </span>
            <div>
              <small>Ticket Price</small>
              <strong>{formatCurrency(event.price)}</strong>
            </div>
          </div>
        </div>

        {/* Sales & Capacity Summary */}
        <div className="detail-modal-stats">
          <div className="detail-stat-box">
            <span className="detail-stat-label">
              <Users size={14} /> Tickets Sold
            </span>
            <strong>
              {sold} / {capacity} ({fillPct}%)
            </strong>
          </div>
          <div className="detail-stat-box">
            <span className="detail-stat-label">
              <Ticket size={14} /> Remaining Seats
            </span>
            <strong>{seatsLeft} seats</strong>
          </div>
          <div className="detail-stat-box">
            <span className="detail-stat-label">
              <DollarSign size={14} /> Est. Revenue
            </span>
            <strong>{formatCurrency(revenue)}</strong>
          </div>
        </div>

        <div className="progress-bar" style={{ marginBottom: 20 }}>
          <div className="progress-bar-fill" style={{ width: `${fillPct}%` }} />
        </div>

        {/* Description */}
        <div style={{ marginBottom: 20 }}>
          <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Description</h4>
          <p style={{ fontSize: 14, color: 'var(--color-text)', lineHeight: 1.7 }}>
            {event.description || 'No description provided.'}
          </p>
        </div>

        {/* Schedule / Agenda */}
        {event.agenda?.length > 0 && (
          <div
            style={{
              background: 'var(--color-bg)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: 16,
              marginBottom: 20,
            }}
          >
            <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Event Schedule</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {event.agenda.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    gap: 14,
                    paddingBottom: idx < event.agenda.length - 1 ? 10 : 0,
                    borderBottom:
                      idx < event.agenda.length - 1 ? '1px solid var(--color-border)' : 'none',
                  }}
                >
                  <span
                    style={{
                      minWidth: 82,
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: 'var(--color-primary)',
                    }}
                  >
                    {item.time}
                  </span>
                  <span style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--color-dark)' }}>
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Footer Actions */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
            gap: 10,
            paddingTop: 12,
            borderTop: '1px solid var(--color-border)',
          }}
        >
          {onReject && event.approvalStatus !== 'REJECTED' && (
            <button
              type="button"
              className="btn btn-danger-soft btn-sm"
              onClick={() => onReject(event.id)}
            >
              <XCircle size={15} />
              Reject
            </button>
          )}
          {onApprove && event.approvalStatus !== 'APPROVED' && (
            <button
              type="button"
              className="btn btn-sm"
              style={{
                background: 'var(--color-success-soft)',
                color: 'var(--color-success-text)',
              }}
              onClick={() => onApprove(event.id)}
            >
              <CheckCircle2 size={15} />
              Approve Event
            </button>
          )}
          {onEdit && (
            <button
              type="button"
              className="btn btn-soft btn-sm"
              onClick={() => {
                onClose();
                onEdit(event);
              }}
            >
              <Edit3 size={15} />
              Edit Event
            </button>
          )}
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
