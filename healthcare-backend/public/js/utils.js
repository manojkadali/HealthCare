
const API_BASE = '/api';
function getToken() { return localStorage.getItem('token'); }
function setToken(token) { localStorage.setItem('token', token); }
function clearToken() { localStorage.removeItem('token'); }
async function apiRequest(path, method='GET', body=null) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(API_BASE + path, { method, headers, body: body ? JSON.stringify(body) : null });
  if (!res.ok) { const err = await res.json().catch(() => ({ message: 'Error' })); throw new Error(err.message); }
  return res.json();
}
function requireAuth() { if (!getToken()) { window.location.href = 'index.html'; } }
function logout() { clearToken(); window.location.href = 'index.html'; }
