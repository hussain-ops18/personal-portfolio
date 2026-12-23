const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
}

export const api = {
  getHealth: () => request('/health'),

  // Projects
  getProjects: (category) => {
    const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    return request(`/projects${query}`);
  },
  createProject: (payload, token) => request('/projects', { method: 'POST', body: payload, token }),
  updateProject: (id, payload, token) => request(`/projects/${id}`, { method: 'PUT', body: payload, token }),
  deleteProject: (id, token) => request(`/projects/${id}`, { method: 'DELETE', token }),

  // Skills
  getSkills: () => request('/skills'),
  createSkill: (payload, token) => request('/skills', { method: 'POST', body: payload, token }),
  updateSkill: (id, payload, token) => request(`/skills/${id}`, { method: 'PUT', body: payload, token }),
  deleteSkill: (id, token) => request(`/skills/${id}`, { method: 'DELETE', token }),

  // Contact Messages
  sendContact: (payload) => request('/contact', { method: 'POST', body: payload }),
  getMessages: (token) => request('/contact', { token }),
  toggleMessageRead: (id, isRead, token) =>
    request(`/contact/${id}/read`, { method: 'PATCH', body: { isRead }, token }),
  deleteMessage: (id, token) => request(`/contact/${id}`, { method: 'DELETE', token }),

  // Site Settings & Resume
  getSettings: () => request('/settings'),
  updateSettings: (payload, token) => request('/settings', { method: 'PUT', body: payload, token }),
  resolveResumeUrl: (resumeUrl) => {
    if (!resumeUrl) return '/resume.pdf';
    if (resumeUrl.startsWith('/api/')) {
      return `${API_BASE}${resumeUrl.slice(4)}`;
    }
    return resumeUrl;
  },

  // Auth
  loginAdmin: (credentials) => request('/auth/login', { method: 'POST', body: credentials }),
  verifyAdmin: (token) => request('/auth/verify', { token }),
};
