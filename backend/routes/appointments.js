// Appointments (leads) — isolated in its own route so conversion tracking
// (GTM / GA4 / Google Ads / Meta) can be attached to lead creation later.
// No tracking code lives here today.
const express = require('express');
const { getDbMode } = require('../config/db');
const Appointment = require('../models/Appointment');
const Service = require('../models/Service');
const { store, generateLeadId } = require('../store');
const { EMAIL_RE, isValidIndianPhone, phoneDigits, isFutureOrToday } = require('../middleware/validate');

const router = express.Router();
const SERVICE_SLUGS = require('../data/services').map((s) => s.slug);
const STATUS_ENUM = ['New', 'Contacted', 'Converted', 'Lost'];

function validateAppointment(body) {
  const errors = {};
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  if (name.length < 2) errors.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (!isValidIndianPhone(phone)) errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  if (!SERVICE_SLUGS.includes(body.service)) errors.service = 'Please choose a service.';
  if (!isFutureOrToday(body.preferredDate)) errors.preferredDate = 'Please choose today or a future date.';
  if (!String(body.preferredTime || '').trim()) errors.preferredTime = 'Please choose a preferred time.';
  return { errors, clean: { name, email, phone: phoneDigits(phone), service: body.service, preferredDate: body.preferredDate, preferredTime: String(body.preferredTime).trim(), message: String(body.message || '').trim() } };
}

function publicLead(a) {
  return {
    leadId: a.leadId, name: a.name, email: a.email, phone: a.phone,
    service: a.service, preferredDate: a.preferredDate, preferredTime: a.preferredTime,
    message: a.message || '', status: a.status, createdAt: a.createdAt,
  };
}

// POST /api/appointments — create a lead
router.post('/', async (req, res, next) => {
  try {
    const { errors, clean } = validateAppointment(req.body);
    if (Object.keys(errors).length) return res.status(400).json({ error: 'Please check the form and try again.', errors });
    let leadId = generateLeadId();
    if (getDbMode() === 'mongodb') {
      // Ensure uniqueness even on collision (extremely unlikely).
      for (let i = 0; i < 5; i++) {
        if (!(await Appointment.findOne({ leadId }))) break;
        leadId = generateLeadId();
      }
      const saved = await Appointment.create({ ...clean, leadId });
      return res.status(201).json(publicLead(saved));
    }
    const lead = { ...clean, leadId, status: 'New', createdAt: new Date().toISOString(), _id: leadId };
    store.appointments.unshift(lead);
    return res.status(201).json(publicLead(lead));
  } catch (err) { next(err); }
});

// GET /api/appointments — list leads, newest first
router.get('/', async (req, res, next) => {
  try {
    if (getDbMode() === 'mongodb') {
      const leads = await Appointment.find().sort({ createdAt: -1 }).lean();
      return res.json(leads.map(publicLead));
    }
    return res.json(store.appointments.map(publicLead));
  } catch (err) { next(err); }
});

// GET /api/appointments/:leadId
router.get('/:leadId', async (req, res, next) => {
  try {
    let lead = null;
    if (getDbMode() === 'mongodb') lead = await Appointment.findOne({ leadId: req.params.leadId }).lean();
    else lead = store.appointments.find((a) => a.leadId === req.params.leadId);
    if (!lead) return res.status(404).json({ error: 'Appointment not found.' });
    return res.json(publicLead(lead));
  } catch (err) { next(err); }
});

// PATCH /api/appointments/:leadId/status
router.patch('/:leadId/status', async (req, res, next) => {
  try {
    const { status } = req.body || {};
    if (!STATUS_ENUM.includes(status)) return res.status(400).json({ error: 'Invalid status.', errors: { status: `Status must be one of: ${STATUS_ENUM.join(', ')}` } });
    if (getDbMode() === 'mongodb') {
      const updated = await Appointment.findOneAndUpdate({ leadId: req.params.leadId }, { status }, { new: true }).lean();
      if (!updated) return res.status(404).json({ error: 'Appointment not found.' });
      return res.json(publicLead(updated));
    }
    const lead = store.appointments.find((a) => a.leadId === req.params.leadId);
    if (!lead) return res.status(404).json({ error: 'Appointment not found.' });
    lead.status = status;
    return res.json(publicLead(lead));
  } catch (err) { next(err); }
});

module.exports = router;
