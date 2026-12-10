# SmileCare Dental Clinic — Mohali, Punjab

A complete, professional full-stack dental clinic website. React 18 + Vite frontend, Node.js + Express + MongoDB (Mongoose) backend, with a working appointment-booking flow that creates trackable leads.

> **Demo contact details for portfolio purposes.** All clinic contact details in this project (phone, WhatsApp, email, address) are fictional/demo details for portfolio purposes. Do not use them to contact a real clinic.

## Features

- Home, Services, About, Book Appointment, Contact and Appointment Success pages
- 7 dental services with descriptions, benefits, duration and price-from
- Dentist profiles, testimonials, clinic gallery, hours and contact info
- Functional appointment form with full validation (Indian 10-digit phone, date today or future)
- Lead creation with unique ID (`SC-YYYYMMDD-XXXXXX`), status workflow New → Contacted → Converted / Lost
- Contact form wired to the backend
- Lead detail + status update via API (no auth, no admin dashboard — leads are fetchable via API)
- Mobile-first responsive design, click-to-call `tel:` links, WhatsApp link, prominent Book Appointment buttons
- Graceful in-memory fallback: the backend works fully without MongoDB running

## Tech stack

| Layer | Stack |
|---|---|
| Frontend | React 18, Vite, React Router v6, Tailwind CSS v3, lucide-react |
| Backend | Node.js, Express, Mongoose, cors, dotenv |
| Database | MongoDB (optional — in-memory fallback when unavailable) |

## Quick start

```bash
# Backend (port 5000)
cd backend
cp .env.example .env   # optional; defaults work without MongoDB
npm install
npm run seed           # seeds 7 services + 3 sample demo leads
npm run dev            # or: npm start

# Frontend (port 5173) — in a second terminal
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api` to http://localhost:5000.

### Production build

```bash
cd frontend && npm run build   # outputs frontend/dist
cd ../backend && npm start     # serves the API on port 5000
```

## API docs

Base URL: `http://localhost:5000/api`

### Services

- `GET /api/services` — list all 7 services
- `GET /api/services/:slug` — one service (e.g. `root-canal-treatment`)

### Appointments (leads)

- `POST /api/appointments` — create a lead. Body:
  ```json
  {
    "name": "Aman Verma",
    "email": "aman@example.com",
    "phone": "9876543210",
    "service": "teeth-cleaning",
    "preferredDate": "2026-12-15",
    "preferredTime": "11:00 AM",
    "message": "Mild sensitivity in upper teeth."
  }
  ```
  Validation: all fields except `message` required; phone must be a valid Indian 10-digit mobile (6–9 start, optional +91/91/0 prefix); `service` must be a known service slug; `preferredDate` must be today or in the future. Success (201):
  ```json
  { "leadId": "SC-20261210-ABC123", "name": "Aman Verma", "service": "teeth-cleaning",
    "preferredDate": "2026-12-15", "preferredTime": "11:00 AM", "status": "New",
    "createdAt": "2026-12-10T..." }
  ```
  Invalid input returns 400 with an `errors` object.
- `GET /api/appointments` — list all leads (newest first)
- `GET /api/appointments/:leadId` — one lead
- `PATCH /api/appointments/:leadId/status` — body `{ "status": "Contacted" }` (enum: New, Contacted, Converted, Lost)

### Contact messages

- `POST /api/contact` — body `{ "name", "email", "phone", "message" }`; returns 201 with the saved message id.

### Health

- `GET /api/health` — `{ "status": "ok", "db": "mongodb" | "memory", ... }`

## Marketing-integration note

Lead submission is isolated in its own route (`backend/routes/appointments.js`) and service layer, and the success response already carries everything a tracker needs (`leadId`, `service`, `preferredDate`, `preferredTime`, `status`). That shape is ready for tag-manager / analytics / ads-platform conversion events to be added later. **No tracking is included in this project** — there is no analytics, tag-manager, advertising or tracking code anywhere in the source.

## Demo disclaimer

SmileCare Dental Clinic, SCO 45-46, 2nd Floor, Sector 70, Mohali, Punjab 160071, phone +91 98765 43210, WhatsApp https://wa.me/919876543210, email hello@smilecare-mohali.in — all fictional demo details for portfolio purposes.
