const API_BASE = '/api';

export function getAdminToken() {
  return localStorage.getItem('rvs_admin_token');
}

export function setAdminToken(token) {
  if (token) {
    localStorage.setItem('rvs_admin_token', token);
  } else {
    localStorage.removeItem('rvs_admin_token');
  }
}

async function request(path, options = {}) {
  const token = getAdminToken();
  const headers = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  // Public
  getSettings: () => request('/settings'),
  getPracticeAreas: (all = false) => request(`/practice-areas${all ? '?all=true' : ''}`),
  getPracticeAreaBySlug: (slug) => request(`/practice-areas/${encodeURIComponent(slug)}`),
  getArticles: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') qs.set(k, v);
    });
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return request(`/articles${suffix}`);
  },
  getArticlesMeta: () => request('/articles/meta'),
  getArticleBySlug: (slug) => request(`/articles/${encodeURIComponent(slug)}`),
  submitContact: (payload) =>
    request('/contact', { method: 'POST', body: JSON.stringify(payload) }),

  // Admin Auth
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  verifySession: () => request('/auth/me'),

  // Admin CRUD
  getIntegrationsStatus: () => request('/settings/integrations'),
  updateSettings: (payload) =>
    request('/settings', { method: 'PUT', body: JSON.stringify(payload) }),

  createArticle: (payload) =>
    request('/articles', { method: 'POST', body: JSON.stringify(payload) }),
  updateArticle: (id, payload) =>
    request(`/articles/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteArticle: (id) => request(`/articles/${id}`, { method: 'DELETE' }),

  createPracticeArea: (payload) =>
    request('/practice-areas', { method: 'POST', body: JSON.stringify(payload) }),
  updatePracticeArea: (id, payload) =>
    request(`/practice-areas/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deletePracticeArea: (id) => request(`/practice-areas/${id}`, { method: 'DELETE' }),

  getEnquiries: () => request('/contact'),
  updateEnquiryStatus: (id, status) =>
    request(`/contact/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  deleteEnquiry: (id) => request(`/contact/${id}`, { method: 'DELETE' }),

  // Cloudinary Upload
  uploadImage: (file, folder) => {
    const formData = new FormData();
    formData.append('image', file);
    if (folder) formData.append('folder', folder);
    return request('/upload/image', { method: 'POST', body: formData });
  },
  deleteImage: (publicId) =>
    request('/upload/image', { method: 'DELETE', body: JSON.stringify({ publicId }) }),
};
