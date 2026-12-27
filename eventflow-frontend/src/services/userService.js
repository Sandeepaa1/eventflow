import api, { USE_MOCK } from './api';
import { MOCK_USERS } from '../data/mockData';

const USERS_STORAGE_KEY = 'eventflow_mock_users_v2';

const loadUsers = () => {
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

const saveUsers = (users) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
};

const stripPassword = ({ password: _, ...safe }) => safe;

export const userService = {
  async getAll() {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: GET /api/admin/users
      const { data } = await api.get('/admin/users');
      return data;
    }
    return loadUsers().map(stripPassword);
  },

  async updateRole(userId, role) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: PATCH /api/admin/users/{id}/role
      const { data } = await api.patch(`/admin/users/${userId}/role`, { role });
      return data;
    }
    const users = loadUsers().map((u) =>
      String(u.id) === String(userId) ? { ...u, role } : u
    );
    saveUsers(users);
    const updated = users.find((u) => String(u.id) === String(userId));
    return stripPassword(updated);
  },

  async toggleStatus(userId) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: PATCH /api/admin/users/{id}/status
      const { data } = await api.patch(`/admin/users/${userId}/status`);
      return data;
    }
    const users = loadUsers().map((u) => {
      if (String(u.id) !== String(userId)) return u;
      return {
        ...u,
        status: u.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE',
      };
    });
    saveUsers(users);
    const updated = users.find((u) => String(u.id) === String(userId));
    return stripPassword(updated);
  },

  async remove(userId) {
    if (!USE_MOCK) {
      // Expected Spring Boot endpoint: DELETE /api/admin/users/{id}
      await api.delete(`/admin/users/${userId}`);
      return true;
    }
    const users = loadUsers().filter((u) => String(u.id) !== String(userId));
    saveUsers(users);
    return true;
  },
};
