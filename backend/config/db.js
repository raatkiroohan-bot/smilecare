const dns = require('dns');
const mongoose = require('mongoose');

let dbMode = 'memory';

function ensureSrvDns(uri) {
  if (
    typeof uri === 'string' &&
    uri.startsWith('mongodb+srv://') &&
    dns.getServers().every((s) => s === '127.0.0.1' || s === '::1')
  ) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }
}

async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/smilecare';
  try {
    ensureSrvDns(uri);
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    dbMode = 'mongodb';
    console.log('MongoDB connected');
  } catch (err) {
    dbMode = 'memory';
    console.log('MongoDB unavailable — using in-memory store (demo mode):', err.message);
  }
  return dbMode;
}

function getDbMode() {
  return dbMode;
}

module.exports = { connectDB, getDbMode, ensureSrvDns };
