const BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
  } catch (e) {
    throw new Error('Could not reach the clinic server. Please check your connection and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Something went wrong. Please try again.');
    err.errors = data.errors || {};
    err.status = res.status;
    throw err;
  }
  return data;
}

export const getServices = () => request('/services');
export const getService = (slug) => request(`/services/${slug}`);
export const createAppointment = (payload) =>
  request('/appointments', { method: 'POST', body: JSON.stringify(payload) });
export const getAppointment = (leadId) => request(`/appointments/${leadId}`);
export const updateAppointmentStatus = (leadId, status) =>
  request(`/appointments/${leadId}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
export const sendContactMessage = (payload) =>
  request('/contact', { method: 'POST', body: JSON.stringify(payload) });

/**
 * Keep-alive ping-pong against Render's 15-minute idle spin-down limit.
 * Pings immediately on mount, every 10 minutes, and when the tab becomes visible.
 */
export function startBackendKeepAlive(intervalMs = 10 * 60 * 1000) {
  let lastPingAt = 0;
  const ping = () => {
    lastPingAt = Date.now();
    fetch(`${BASE}/ping`, { method: 'GET' }).catch(() => {});
  };
  ping();
  const timer = setInterval(ping, intervalMs);
  const onVisible = () => {
    if (!document.hidden && Date.now() - lastPingAt >= intervalMs - 60 * 1000) {
      ping();
    }
  };
  document.addEventListener('visibilitychange', onVisible);
  return () => {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', onVisible);
  };
}
