require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const { connectDB, getDbMode } = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api/images', express.static(path.join(__dirname, 'public', 'images')));

let dbPromise;
function ensureDb() {
  if (!dbPromise) dbPromise = connectDB();
  return dbPromise;
}

app.get('/api/ping', (req, res) => {
  res.json({ success: true, pong: true, service: 'smilecare-api', time: new Date().toISOString() });
});

app.use('/api', async (req, res, next) => {
  if (req.path === '/ping') return next();
  await ensureDb();
  next();
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', clinic: 'SmileCare Dental Clinic', db: getDbMode(), time: new Date().toISOString() });
});

app.use('/api/services', require('./routes/services'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/contact', require('./routes/contact'));

app.use('/api', (req, res) => res.status(404).json({ error: 'API route not found.' }));
app.use(errorHandler);

if (!process.env.VERCEL && require.main === module) {
  ensureDb().then(() => {
    app.listen(PORT, () => {
      console.log(`SmileCare API running on http://localhost:${PORT} (db: ${getDbMode()})`);
    });
  });
}

module.exports = app;
