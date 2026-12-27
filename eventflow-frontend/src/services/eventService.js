import api, { USE_MOCK } from './api';
import { MOCK_EVENTS } from '../data/mockData';

const STORAGE_KEY = 'eventflow_mock_events_v2';

const loadEvents = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      return parsed.map((evt) => {
        const match = MOCK_EVENTS.find((m) => m.id === evt.id);
        return {
          ...evt,
          approvalStatus: evt.approvalStatus || match?.approvalStatus || 'APPROVED',
          organizerId: evt.organizerId ?? match?.organizerId ?? 2,
          image: evt.image || match?.image || MOCK_EVENTS[0].image,
        };
      });
    } catch {
      return [...MOCK_EVENTS];
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_EVENTS));
  return [...MOCK_EVENTS];
};

const saveEvents = (events) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
};

export const eventService = {
  async getAll() {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: GET /api/events
      const { data } = await api.get('/events');
      return data;
    }
    return loadEvents();
  },

  async getPublic() {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: GET /api/events?status=APPROVED
      const { data } = await api.get('/events', { params: { status: 'APPROVED' } });
      return data;
    }
    return loadEvents().filter((e) => e.approvalStatus === 'APPROVED');
  },

  async getByOrganizer(organizerId) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: GET /api/events/organizer/{id}
      const { data } = await api.get(`/events/organizer/${organizerId}`);
      return data;
    }
    return loadEvents().filter((e) => String(e.organizerId) === String(organizerId));
  },

  async getById(id) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: GET /api/events/{id}
      const { data } = await api.get(`/events/${id}`);
      return data;
    }
    const events = loadEvents();
    const found = events.find((e) => String(e.id) === String(id));
    if (!found) {
      throw new Error('Event not found');
    }
    return found;
  },

  async create(payload) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: POST /api/events
      const { data } = await api.post('/events', payload);
      return data;
    }
    const events = loadEvents();
    const newEvent = {
      ...payload,
      id: Date.now(),
      sold: 0,
      capacity: Number(payload.capacity),
      price: Number(payload.price),
      featured: Boolean(payload.featured),
      approvalStatus: payload.approvalStatus || 'PENDING',
      organizerId: payload.organizerId ?? 2,
      image: payload.image || MOCK_EVENTS[events.length % MOCK_EVENTS.length].image,
      agenda: payload.agenda || [
        { time: '09:00 AM', title: 'Registration & Welcome Coffee' },
        { time: '10:00 AM', title: 'Opening Keynote Session' },
        { time: '12:30 PM', title: 'Networking Lunch Break' },
        { time: '02:00 PM', title: 'Interactive Track & Closing Q&A' },
      ],
    };
    saveEvents([newEvent, ...events]);
    return newEvent;
  },

  async update(id, payload) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: PUT /api/events/{id}
      const { data } = await api.put(`/events/${id}`, payload);
      return data;
    }
    const events = loadEvents();
    const updated = events.map((e) =>
      String(e.id) === String(id)
        ? {
            ...e,
            ...payload,
            image: payload.image || e.image,
            capacity: Number(payload.capacity),
            price: Number(payload.price),
          }
        : e
    );
    saveEvents(updated);
    return updated.find((e) => String(e.id) === String(id));
  },

  async updateApprovalStatus(id, approvalStatus) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: PATCH /api/admin/events/{id}/status
      const { data } = await api.patch(`/admin/events/${id}/status`, { approvalStatus });
      return data;
    }
    const events = loadEvents().map((e) =>
      String(e.id) === String(id) ? { ...e, approvalStatus } : e
    );
    saveEvents(events);
    return events.find((e) => String(e.id) === String(id));
  },

  async toggleFeatured(id) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: PATCH /api/admin/events/{id}/featured
      const { data } = await api.patch(`/admin/events/${id}/featured`);
      return data;
    }
    const events = loadEvents().map((e) =>
      String(e.id) === String(id) ? { ...e, featured: !e.featured } : e
    );
    saveEvents(events);
    return events.find((e) => String(e.id) === String(id));
  },

  async remove(id) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: DELETE /api/events/{id}
      await api.delete(`/events/${id}`);
      return true;
    }
    const events = loadEvents().filter((e) => String(e.id) !== String(id));
    saveEvents(events);
    return true;
  },

  async adjustSoldCount(id, delta) {
    const events = loadEvents();
    const updated = events.map((e) => {
      if (String(e.id) !== String(id)) return e;
      const nextSold = Math.max(0, Math.min(e.capacity, (e.sold || 0) + delta));
      return { ...e, sold: nextSold };
    });
    saveEvents(updated);
  },
};
