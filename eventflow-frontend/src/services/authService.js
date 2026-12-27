import api, { USE_MOCK } from './api';
import { MOCK_USERS } from '../data/mockData';

const TOKEN_KEY = 'eventflow_token';
const USER_KEY = 'eventflow_user';
const USERS_STORAGE_KEY = 'eventflow_mock_users_v2';

const loadMockUsers = () => {
  const stored = localStorage.getItem(USERS_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [...MOCK_USERS];
    }
  }
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(MOCK_USERS));
  return [...MOCK_USERS];
};

export const authService = {
  getCurrentUser() {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  async login({ email, password }) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: POST /api/auth/login
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      return data;
    }

    const users = loadMockUsers();
    const matched = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (!matched) {
      throw new Error('Invalid email or password. Try the demo credentials below.');
    }

    if (matched.status === 'SUSPENDED') {
      throw new Error('This account has been suspended by an administrator.');
    }

    const { password: _, ...safeUser } = matched;
    const token = `mock-jwt-${safeUser.role}-${safeUser.id}-${Date.now()}`;
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(safeUser));
    return { token, user: safeUser };
  },

  async register({ name, email, password, role = 'ATTENDEE' }) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: POST /api/auth/register
      // Note: Backend should NEVER allow self-registration as ADMIN
      const safeRole = role === 'ORGANIZER' ? 'ORGANIZER' : 'ATTENDEE';
      const { data } = await api.post('/auth/register', { name, email, password, role: safeRole });
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      return data;
    }

    const users = loadMockUsers();
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }

    // Security rule: public signup only allows ATTENDEE or ORGANIZER
    const safeRole = role === 'ORGANIZER' ? 'ORGANIZER' : 'ATTENDEE';
    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: safeRole,
      status: 'ACTIVE',
      createdAt: new Date().toISOString().split('T')[0],
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));

    const { password: _, ...safeUser } = newUser;
    const token = `mock-jwt-${safeUser.role}-${safeUser.id}-${Date.now()}`;
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(safeUser));
    return { token, user: safeUser };
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};
