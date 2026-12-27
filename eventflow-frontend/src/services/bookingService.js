import api, { USE_MOCK } from './api';
import { MOCK_BOOKINGS } from '../data/mockData';
import { eventService } from './eventService';

const STORAGE_KEY = 'eventflow_mock_bookings_v2';

const loadBookings = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [...MOCK_BOOKINGS];
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_BOOKINGS));
  return [...MOCK_BOOKINGS];
};

const saveBookings = (bookings) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
};

export const bookingService = {
  async getAll() {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: GET /api/bookings
      const { data } = await api.get('/bookings');
      return data;
    }
    return loadBookings();
  },

  async getByUser(userId) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: GET /api/bookings/my
      const { data } = await api.get('/bookings/my');
      return data;
    }
    return loadBookings().filter((b) => String(b.userId) === String(userId));
  },

  async create({ event, user, quantity, attendeeName, attendeeEmail }) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: POST /api/bookings
      const { data } = await api.post('/bookings', {
        eventId: event.id,
        quantity,
        attendeeName,
        attendeeEmail,
      });
      return data;
    }

    const available = event.capacity - (event.sold || 0);
    if (quantity > available) {
      throw new Error(`Only ${available} seat(s) left for this event.`);
    }

    const booking = {
      id: `BK-${Math.floor(10000 + Math.random() * 89999)}`,
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      eventTime: event.time,
      eventVenue: event.venue,
      eventImage: event.image,
      category: event.category,
      userId: user?.id ?? 0,
      attendeeName: attendeeName || user?.name || 'Guest Attendee',
      attendeeEmail: attendeeEmail || user?.email || 'guest@eventflow.lk',
      quantity,
      unitPrice: event.price,
      totalPrice: event.price * quantity,
      status: 'CONFIRMED',
      bookedAt: new Date().toISOString().split('T')[0],
    };

    const bookings = loadBookings();
    saveBookings([booking, ...bookings]);
    await eventService.adjustSoldCount(event.id, quantity);
    return booking;
  },

  async cancel(bookingId) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: PATCH /api/bookings/{id}/cancel
      const { data } = await api.patch(`/bookings/${bookingId}/cancel`);
      return data;
    }
    const bookings = loadBookings();
    const target = bookings.find((b) => b.id === bookingId);
    if (!target) throw new Error('Booking not found');
    const updated = bookings.map((b) =>
      b.id === bookingId ? { ...b, status: 'CANCELLED' } : b
    );
    saveBookings(updated);
    if (target.status !== 'CANCELLED') {
      await eventService.adjustSoldCount(target.eventId, -target.quantity);
    }
    return updated.find((b) => b.id === bookingId);
  },
};
