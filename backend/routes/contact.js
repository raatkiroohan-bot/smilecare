const express = require('express');
const { getDbMode } = require('../config/db');
const ContactMessage = require('../models/ContactMessage');
const { store } = require('../store');
const { EMAIL_RE, isValidIndianPhone, phoneDigits } = require('../middleware/validate');

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const errors = {};
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim();
    const phone = String(req.body.phone || '').trim();
    const message = String(req.body.message || '').trim();
    if (name.length < 2) errors.name = 'Please enter your full name.';
    if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
    if (!isValidIndianPhone(phone)) errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    if (message.length < 5) errors.message = 'Please write your message.';
    if (Object.keys(errors).length) return res.status(400).json({ error: 'Please check the form and try again.', errors });

    const clean = { name, email, phone: phoneDigits(phone), message };
    if (getDbMode() === 'mongodb') {
      const saved = await ContactMessage.create(clean);
      return res.status(201).json({ id: String(saved._id), name: saved.name, email: saved.email, createdAt: saved.createdAt });
    }
    const saved = { ...clean, id: `msg-${Date.now()}`, createdAt: new Date().toISOString() };
    store.messages.unshift(saved);
    return res.status(201).json(saved);
  } catch (err) { next(err); }
});

module.exports = router;
