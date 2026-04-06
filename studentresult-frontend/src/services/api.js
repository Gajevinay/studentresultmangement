// Central API service for all backend calls
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

// ─── Auth ────────────────────────────────────────────────────────────────────
export const authAPI = {
  login: async (username, password) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    return data;
  },

  register: async (username, password, role = 'STUDENT') => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, role }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    return data;
  },
};

// ─── Students ─────────────────────────────────────────────────────────────────
export const studentAPI = {
  getAll: async () => {
    const res = await fetch(`${BASE_URL}/students`);
    if (!res.ok) throw new Error('Failed to fetch students');
    return res.json();
  },

  getById: async (id) => {
    const res = await fetch(`${BASE_URL}/students/${id}`);
    if (!res.ok) throw new Error('Student not found');
    return res.json();
  },

  getByUserId: async (userId) => {
    const res = await fetch(`${BASE_URL}/students/user/${userId}`);
    if (!res.ok) throw new Error('Student profile not found');
    return res.json();
  },

  getByRoll: async (rollNumber) => {
    const res = await fetch(`${BASE_URL}/students/roll/${rollNumber}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Student not found');
    return data;
  },

  searchByName: async (name) => {
    const res = await fetch(`${BASE_URL}/students/search?name=${encodeURIComponent(name)}`);
    if (!res.ok) throw new Error('Search failed');
    return res.json();
  },

  add: async (student) => {
    const res = await fetch(`${BASE_URL}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to add student');
    return data;
  },

  update: async (id, student) => {
    const res = await fetch(`${BASE_URL}/students/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to update student');
    return data;
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/students/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to delete student');
    return data;
  },
};

// ─── Results ─────────────────────────────────────────────────────────────────
export const resultAPI = {
  getAll: async () => {
    const res = await fetch(`${BASE_URL}/results`);
    if (!res.ok) throw new Error('Failed to fetch results');
    return res.json();
  },

  getByUser: async (userId) => {
    const res = await fetch(`${BASE_URL}/results/user/${userId}`);
    if (!res.ok) throw new Error('Failed to fetch results');
    return res.json();
  },

  add: async (result) => {
    const res = await fetch(`${BASE_URL}/results`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(result),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to add result');
    return data;
  },

  update: async (id, result) => {
    const res = await fetch(`${BASE_URL}/results/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(result),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to update result');
    return data;
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/results/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to delete result');
    return data;
  },
};

// ─── Session helpers ──────────────────────────────────────────────────────────
export const setSession  = (user) => localStorage.setItem('user', JSON.stringify(user));
export const getSession  = ()     => { const u = localStorage.getItem('user'); return u ? JSON.parse(u) : null; };
export const clearSession = ()    => localStorage.removeItem('user');
