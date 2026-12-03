# Uber Clone – Starter Project

A beginner-friendly ride-booking app scaffold with:
- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Database:** Supabase PostgreSQL
- **Authentication:** Supabase Auth (email/password)

This is a learning/demo project, not a production ride-hailing service. It does not include live driver tracking, payments, dispatch optimization, or background location tracking.

## 1. Requirements
- Node.js 18+
- A Supabase account and a new Supabase project

## 2. Database setup
1. Open your Supabase project.
2. Go to **SQL Editor**.
3. Open `supabase/schema.sql` from this project, copy its contents, and run it.
4. In **Authentication → Providers**, enable Email.
5. For local testing, you can disable email confirmation in the Supabase Auth settings. Do not do this for a public production app.

## 3. Configure environment files
Copy:
- `frontend/.env.example` to `frontend/.env`
- `backend/.env.example` to `backend/.env`

Fill in your own Supabase project URL and keys. Never upload real keys to GitHub.
- Frontend: use the Supabase **anon/public** key only.
- Backend: use the **service_role** key only on the server. Never put it in frontend files.

## 4. Run the backend
```bash
cd backend
npm install
npm run dev
```
Backend runs at `http://localhost:5000`.

## 5. Run the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL printed by Vite (usually `http://localhost:5173`).

## 6. Test flow
1. Create an account or sign in.
2. Enter pickup and drop-off locations.
3. Select a ride type and request a ride.
4. The ride appears in the ride history.
5. Use the Cancel button while the ride is still requested.

## Project structure
```text
uber_clone_project/
├── frontend/          # React user interface
├── backend/           # Express API
├── supabase/          # SQL schema and setup notes
└── README.md
```

## Important
This starter uses a simple text field for pickup/drop-off. Add a maps provider, address autocomplete, driver app, real-time updates, payments, rate limiting, validation, and proper operational/security reviews before any real-world deployment.
