import { useEffect, useRef, useState } from 'react';
import { Edit3, Eye, ImagePlus, Link2, Plus, Trash2, Upload, X } from 'lucide-react';
import musicImg from '../assets/events/music-festival.jpg';
import networkingImg from '../assets/events/networking-gala.jpg';
import techImg from '../assets/events/tech-conference.jpg';
import workshopImg from '../assets/events/ux-workshop.jpg';
import Badge from '../components/common/Badge';
import ConfirmModal from '../components/common/ConfirmModal';
import EventDetailsModal from '../components/common/EventDetailsModal';
import Toast from '../components/common/Toast';
import { useAuth } from '../context/AuthContext';
import { eventService } from '../services/eventService';
import {
  formatCurrency,
  formatDate,
  getApprovalBadgeVariant,
  getCategoryBadgeVariant,
} from '../utils/formatters';

const PRESET_COVERS = [
  { label: 'Tech Stage', src: techImg },
  { label: 'Concert', src: musicImg },
  { label: 'Workshop', src: workshopImg },
  { label: 'Gala', src: networkingImg },
];

const EMPTY_FORM = {
  title: '',
  category: 'Conference',
  date: '2027-04-15',
  time: '09:30 AM',
  venue: '',
  organizer: '',
  price: 2500,
  capacity: 150,
  featured: false,
  description: '',
  image: techImg,
};

const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB for local mock storage

export default function ManageEventsPage() {
  const { user, isAdmin } = useAuth();
  const [events, setEvents] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewingEvent, setViewingEvent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [imageError, setImageError] = useState('');
  const [toast, setToast] = useState(null);
  const fileInputRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const fetchEvents = async () => {
    const data = isAdmin
      ? await eventService.getAll()
      : await eventService.getByOrganizer(user?.id);
    setEvents(data);
  };

  useEffect(() => {
    if (!user) return;
    let active = true;
    const loader = isAdmin
      ? eventService.getAll()
      : eventService.getByOrganizer(user.id);
    loader.then((data) => {
      if (active) setEvents(data);
    });
    return () => {
      active = false;
    };
  }, [user, isAdmin]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, organizer: user?.name || 'EventFlow Team' });
    setImageUrlInput('');
    setImageError('');
    setModalOpen(true);
  };

  const openEditModal = (event) => {
    setEditingId(event.id);
    setForm({
      title: event.title,
      category: event.category,
      date: event.date,
      time: event.time,
      venue: event.venue,
      organizer: event.organizer || user?.name || 'EventFlow Team',
      price: event.price,
      capacity: event.capacity,
      featured: Boolean(event.featured),
      description: event.description || '',
      image: event.image || techImg,
    });
    setImageUrlInput(
      typeof event.image === 'string' && event.image.startsWith('http') ? event.image : ''
    );
    setImageError('');
    setModalOpen(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageError('');

    if (!file.type.startsWith('image/')) {
      setImageError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setImageError('Image is too large. Please choose a file under 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
      setImageUrlInput('');
    };
    reader.onerror = () => {
      setImageError('Failed to read image file.');
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    if (!/^https?:\/\/.+/i.test(trimmed)) {
      setImageError('Please enter a valid URL starting with http:// or https://');
      return;
    }
    setImageError('');
    setForm((prev) => ({ ...prev, image: trimmed }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await eventService.update(editingId, form);
        showToast('Event updated successfully.', 'success');
      } else {
        await eventService.create({
          ...form,
          organizerId: user?.id,
          approvalStatus: isAdmin ? 'APPROVED' : 'PENDING',
        });
        showToast(
          isAdmin
            ? 'Event published immediately!'
            : 'Event submitted for Admin approval!',
          'success'
        );
      }
      setModalOpen(false);
      await fetchEvents();
    } catch (err) {
      showToast(err.message || 'Failed to save event.', 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await eventService.remove(deleteTarget.id);
      showToast('Event deleted successfully.', 'success');
      setDeleteTarget(null);
      await fetchEvents();
    } catch (err) {
      showToast(err.message || 'Failed to delete event.', 'error');
    } finally {
      setDeleting(false);
    }
  };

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
            {isAdmin ? 'Create & Edit Events' : 'My Events'}
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>
            {isAdmin
              ? 'Events created by an Admin are automatically approved and published.'
              : 'New organizer events go to the Admin approval queue before appearing publicly.'}
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={18} />
          New Event
        </button>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th>Price</th>
                <th>Sold / Cap</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: 32 }}>
                    You haven&apos;t created any events yet. Click &quot;New Event&quot; to get
                    started.
                  </td>
                </tr>
              ) : (
                events.map((event) => (
                  <tr key={event.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <img
                          src={event.image}
                          alt={event.title}
                          style={{
                            width: 56,
                            height: 40,
                            borderRadius: 8,
                            objectFit: 'cover',
                            flexShrink: 0,
                          }}
                        />
                        <div>
                          <strong style={{ color: 'var(--color-dark)' }}>{event.title}</strong>
                          <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                            {event.venue}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <Badge variant={getCategoryBadgeVariant(event.category)}>
                        {event.category}
                      </Badge>
                    </td>
                    <td>{formatDate(event.date)}</td>
                    <td>
                      <Badge variant={getApprovalBadgeVariant(event.approvalStatus)}>
                        {event.approvalStatus}
                      </Badge>
                    </td>
                    <td>{formatCurrency(event.price)}</td>
                    <td>
                      {event.sold || 0} / {event.capacity}
                    </td>
                    <td>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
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
                          className="icon-btn"
                          title="Edit event"
                          onClick={() => openEditModal(event)}
                        >
                          <Edit3 size={16} />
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="modal-card">
            <div className="modal-header">
              <h2>{editingId ? 'Edit Event' : 'Create New Event'}</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
            >
              {/* Event Cover Image Picker */}
              <div className="form-group">
                <label className="form-label">Event Cover Image</label>

                <div className="image-picker-box">
                  {form.image ? (
                    <div className="image-preview-wrap">
                      <img src={form.image} alt="Event cover preview" className="image-preview" />
                      <div className="image-preview-actions">
                        <button
                          type="button"
                          className="btn btn-white btn-sm"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Upload size={14} />
                          Change
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => {
                            setForm((prev) => ({ ...prev, image: '' }));
                            setImageUrlInput('');
                          }}
                        >
                          <Trash2 size={14} />
                          Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="image-dropzone"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <ImagePlus size={26} color="var(--color-primary)" />
                      <strong>Click to upload cover image</strong>
                      <span>JPG, PNG, or WebP · Recommended 16:9 · Max 2 MB</span>
                    </button>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                  />

                  <div className="image-url-row">
                    <div className="input-with-icon" style={{ flex: 1 }}>
                      <Link2 size={15} className="input-icon" />
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Or paste an image URL (https://...)"
                        value={imageUrlInput}
                        onChange={(e) => setImageUrlInput(e.target.value)}
                      />
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleApplyUrl}
                    >
                      Apply URL
                    </button>
                  </div>

                  <div className="preset-covers">
                    <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                      Quick covers:
                    </span>
                    {PRESET_COVERS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        className={`preset-thumb-btn ${form.image === preset.src ? 'active' : ''}`}
                        onClick={() => {
                          setForm((prev) => ({ ...prev, image: preset.src }));
                          setImageUrlInput('');
                          setImageError('');
                        }}
                        title={preset.label}
                      >
                        <img src={preset.src} alt={preset.label} />
                      </button>
                    ))}
                  </div>

                  {imageError && <div className="form-error">{imageError}</div>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Event Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Colombo Cloud Summit 2027"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="Conference">Conference</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Music">Music</option>
                    <option value="Networking">Networking</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Organizer Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.organizer}
                    onChange={(e) => setForm({ ...form, organizer: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    className="form-input"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Start Time</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="09:30 AM"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Venue</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. BMICH Main Hall, Colombo"
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Ticket Price (LKR)</label>
                  <input
                    type="number"
                    min="0"
                    className="form-input"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Seat Capacity</label>
                  <input
                    type="number"
                    min="1"
                    className="form-input"
                    value={form.capacity}
                    onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-textarea"
                  placeholder="Describe what attendees can expect..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                />
              </div>

              {isAdmin && (
                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />
                  Feature this event on the Home page
                </label>
              )}

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: 10,
                  marginTop: 8,
                  paddingBottom: 4,
                }}
              >
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingId
                    ? 'Save Changes'
                    : isAdmin
                      ? 'Publish Event'
                      : 'Submit for Approval'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <EventDetailsModal
        event={viewingEvent}
        onClose={() => setViewingEvent(null)}
        onEdit={(evt) => openEditModal(evt)}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Event?"
        itemName={deleteTarget?.title}
        description="All associated event listings will be permanently removed. This action cannot be undone."
        confirmLabel="Delete Event"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <Toast toast={toast} />
    </div>
  );
}
