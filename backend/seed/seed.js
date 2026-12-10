require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB, getDbMode } = require('../config/db');
const Service = require('../models/Service');
const Appointment = require('../models/Appointment');
const servicesData = require('../data/services');
const { store, generateLeadId } = require('../store');

const sampleLeads = [
  { name: 'Aman Verma', email: 'aman@example.com', phone: '9876543210', service: 'teeth-cleaning', preferredDate: '2026-12-15', preferredTime: '11:00 AM', message: 'Routine cleaning, mild sensitivity.', status: 'New' },
  { name: 'Priya Sharma', email: 'priya@example.com', phone: '9812345678', service: 'root-canal-treatment', preferredDate: '2026-12-16', preferredTime: '4:00 PM', message: 'Pain in lower molar for 3 days.', status: 'Contacted' },
  { name: 'Rohit Gupta', email: 'rohit@example.com', phone: '9988776655', service: 'dental-checkup', preferredDate: '2026-12-17', preferredTime: '10:00 AM', message: '', status: 'New' },
];

async function main() {
  await connectDB();
  if (getDbMode() === 'mongodb') {
    await Service.deleteMany({});
    await Appointment.deleteMany({});
    await Service.insertMany(servicesData);
    for (const lead of sampleLeads) {
      await Appointment.create({ ...lead, leadId: generateLeadId() });
    }
    console.log(`Seeded ${servicesData.length} services and ${sampleLeads.length} sample appointment leads (MongoDB).`);
    await mongoose.disconnect();
  } else {
    store.services = servicesData.map((s) => ({ ...s, _id: `svc-${s.slug}` }));
    store.appointments = sampleLeads.map((lead) => ({ ...lead, leadId: generateLeadId(), createdAt: new Date().toISOString(), _id: lead.name }));
    console.log(`Seeded ${servicesData.length} services and ${sampleLeads.length} sample appointment leads (in-memory — MongoDB not running, nothing persisted).`);
    console.log('Tip: start MongoDB and re-run `npm run seed` to persist the seed data.');
  }
}

main().catch((err) => { console.error(err); process.exit(1); });
