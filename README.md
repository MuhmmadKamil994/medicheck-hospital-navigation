# MediCheck — Hospital Navigation & AI Symptom Triage

This is my final year project for BS Information Technology (The Islamia University of Bahawalpur, session 2023–2027).
Supervisor: Mr Abdul Karim Nawaz.

The idea came from a real problem I noticed around me. When people feel sick, they don't know if they should go to the emergency room or just see a normal doctor. Finding a nearby hospital that accepts their insurance is also very difficult in Pakistan.

So I built this web app to solve that problem.

## How it works

1. The user enters their symptoms, like fever, headache or chest pain. This works even without login (guest mode).
2. The app uses AI (Google Gemini) to analyse the symptoms and suggests possible conditions, with one of three urgency levels:
   - 🔴 **Emergency** — go to the emergency room immediately
   - 🟡 **Semi-urgent** — see a doctor within 24 hours
   - 🟢 **Routine** — book a normal GP appointment
3. The app then shows nearby hospitals on an interactive map. The user can filter by distance, specialty, insurance provider and open-now status, and see the route to the hospital.
4. The user can book an appointment directly from the app and gets a token confirmation. A reminder system runs every 30 minutes.

> ⚠️ MediCheck gives AI guidance only. It is not a replacement for a doctor. In an emergency, call Rescue 1122.

## Main features

- AI symptom checker with guided questions and urgency levels (guest + logged-in)
- Interactive hospital map (Leaflet + OpenStreetMap) with distance / specialty / insurance / open-now filters and route overlay
- Online appointment booking with time slots and token confirmation — double-booking protection (one active booking per hospital slot) and past-time slots are rejected
- Insurance compatibility checker (Sehat Card, private insurance, self-pay)
- User dashboard with health timeline and upcoming appointment
- Admin console: KPIs, hospital add/edit/delete, appointment confirm/cancel, user management
- Secure authentication (JWT), rate limiting, helmet security headers, input validation on every route
- 8 Bahawalpur hospitals auto-seeded on first boot

## Tech stack

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB (Atlas)
- **AI:** Google Gemini API
- **Map:** Leaflet + OpenStreetMap (routing via OSRM, geocoding via Nominatim)
- **Authentication:** JWT (separate user and admin tokens), bcrypt password hashing
- **SMS:** demo mode (simulated; pluggable provider)
- **Hosting:** Render (backend) + Vercel (frontend)

## Live demo

- Backend API: https://medicheck-api-ay1i.onrender.com (`/api/health` to check status)
- Frontend: https://medicheck-hospital-navigation-sigma.vercel.app

Note: the free Render tier sleeps after 15 minutes of inactivity, so the first request can take 30–50 seconds.

## How to run locally

Clone the repo:

```bash
git clone https://github.com/MuhmmadKamil994/medicheck-hospital-navigation
```

Backend:

```bash
cd server
npm install
```

Create a `.env` file in `server/` with:

```
MONGODB_URI=your_mongodb_atlas_connection_string
GEMINI_API_KEY=your_gemini_key
JWT_SECRET=a_long_random_secret
SMS_PROVIDER=demo
ENABLE_REMINDERS=true
SEED_ON_BOOT=true
```

Then start it:

```bash
npm start
```

Frontend (in a second terminal):

```bash
cd client
npm install
npm run dev
```

Set `VITE_API_URL` in `client/.env` to your backend URL (for local development, `http://localhost:5000`).

## Admin account

Set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` as environment variables and deploy once — the admin account is created on boot. Delete both variables afterwards.

## Deployment

See `DEPLOY_GUIDE.md` for the full click-by-click guide (Render + Vercel). After the frontend is live, set `CORS_ORIGIN` on Render to the frontend URL.

## Project structure

```
client/   React + Vite frontend (pages, components, Leaflet hospital map)
server/   Node.js + Express API (routes, controllers, models, services)
```

## Documentation

- `SRS Report.docx` — Software Requirements Specification (problem statement, requirements, use cases)
- `SDD report.docx` — Software Design Description (architecture, diagrams, data dictionary, API interfaces, test cases)
- `DEPLOY_GUIDE.md` — step-by-step deployment guide (Render + Vercel)

Implementation notes: the map uses Leaflet with free OpenStreetMap tiles (OSRM for routing, Nominatim for geocoding) instead of a paid maps API, and SMS reminders run in demo mode through a pluggable provider because Twilio trial accounts are not available in Pakistan — a local SMS gateway can be connected later without changing the booking code.

---

Developed by Muhammad Kamil
