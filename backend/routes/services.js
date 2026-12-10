const express = require('express');
const { getDbMode } = require('../config/db');
const Service = require('../models/Service');
const { store } = require('../store');

const router = express.Router();

function pub(s) {
  return { name: s.name, slug: s.slug, description: s.description, benefits: s.benefits, priceFrom: s.priceFrom, duration: s.duration };
}

router.get('/', async (req, res, next) => {
  try {
    if (getDbMode() === 'mongodb') {
      const list = await Service.find().lean();
      return res.json(list.map(pub));
    }
    return res.json(store.services.map(pub));
  } catch (err) { next(err); }
});

router.get('/:slug', async (req, res, next) => {
  try {
    let s = null;
    if (getDbMode() === 'mongodb') s = await Service.findOne({ slug: req.params.slug }).lean();
    else s = store.services.find((x) => x.slug === req.params.slug);
    if (!s) return res.status(404).json({ error: 'Service not found.' });
    return res.json(pub(s));
  } catch (err) { next(err); }
});

module.exports = router;
