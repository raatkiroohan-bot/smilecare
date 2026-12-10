// Shared validation helpers for appointment + contact routes.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Indian 10-digit mobile: starts 6-9, optional +91 / 91 / 0 prefix, spaces/dashes stripped.
function normalisePhone(raw) {
  return String(raw || '').replace(/[\s-]/g, '');
}
function isValidIndianPhone(raw) {
  const p = normalisePhone(raw);
  return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(p);
}
function phoneDigits(raw) {
  const p = normalisePhone(raw).replace(/^\+?91|^0/, '');
  return p;
}
function isFutureOrToday(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || ''))) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(`${dateStr}T00:00:00`);
  return !Number.isNaN(d.getTime()) && d >= today;
}

module.exports = { EMAIL_RE, isValidIndianPhone, phoneDigits, isFutureOrToday };
