// In-memory fallback store — used when MongoDB is unavailable so the demo
// works fully without a database. Mirrors the Mongoose models' shape.
const seedServices = require('./data/services');

const store = {
  services: seedServices.map((s) => ({ ...s, _id: `svc-${s.slug}` })),
  appointments: [],
  messages: [],
};

function generateLeadId() {
  const d = new Date();
  const datePart = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `SC-${datePart}-${rand}`;
}

module.exports = { store, generateLeadId };
