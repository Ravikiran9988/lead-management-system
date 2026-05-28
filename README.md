# Lead Management System (Mini CRM)

A simple full stack lead management app with React frontend, Node.js + Express backend, and PostgreSQL database.

## Project Structure

```
crm/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── leadsController.js
│   ├── routes/
│   │   └── leads.js
│   ├── sql/
│   │   └── init.sql
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DashboardCards.js
│   │   │   ├── LeadForm.js
│   │   │   ├── LeadTable.js
│   │   │   ├── SearchBar.js
│   │   │   └── Toast.js
│   │   ├── pages/
│   │   │   └── HomePage.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Features

- Add a lead with name, phone, and source
- See all leads in a responsive table
- Update lead status to Interested, Not Interested, or Converted
- Delete leads
- Search, filter, sort, and paginate leads
- Dashboard metrics for total, interested, converted, and not interested leads
- Toast notifications for important actions
- Backend REST APIs with proper error handling and CORS

## Backend Setup

1. Open a terminal and go to the backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file from the example:

```bash
copy .env.example .env
```

4. Update `.env` with your PostgreSQL credentials.

5. Create the database and table:

- Using `psql`:

```bash
psql -f sql/init.sql
```

- Or manually:

```sql
CREATE DATABASE lead_management;
\c lead_management;
CREATE TABLE IF NOT EXISTS leads (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  source VARCHAR(50) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Interested',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

6. Start the backend server:

```bash
npm start
```

The backend should run on `http://localhost:5000`.

## Frontend Setup

1. Open a second terminal and go to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file from the example:

```bash
copy .env.example .env
```

4. Start the frontend app:

```bash
npm start
```

The frontend will serve on `http://localhost:5173` by default.

## Frontend / Backend Connection

- Frontend API base URL is configured using `VITE_API_URL`.
- Backend exposes routes under `/api/leads`:
  - `GET /api/leads`
  - `POST /api/leads`
  - `PUT /api/leads/:id`
  - `DELETE /api/leads/:id`

## Deployment Notes

- Frontend: Vercel deploy by pointing to `frontend/` and using `npm start`.
- Backend: Deploy to services like Railway or Render using `backend/` and the `npm start` script.
- PostgreSQL: Use managed DB providers like Supabase or Neon, then update `DATABASE_URL`.

## Useful Commands

- `cd backend && npm install`
- `cd backend && npm start`
- `cd backend && npm test`
- `cd frontend && npm install`
- `cd frontend && npm start`
- `cd frontend && npm test`

## Testing

### Backend tests

```bash
cd backend
npm test
```

The backend uses Jest and Supertest to cover:
- Add lead API
- Get all leads API
- Update lead status API
- Delete lead API
- Validation error handling
- Invalid ID handling

### Frontend tests

```bash
cd frontend
npm test
```

The frontend uses Jest and React Testing Library to cover:
- Form rendering and validation
- Add lead submission flow
- Lead table rendering
- Status update interaction
- Delete button interaction
- API loading and error states

## Continuous Integration

A GitHub Actions workflow is included at `.github/workflows/ci.yml`.
It installs dependencies and runs backend and frontend tests automatically on push and pull request.

## Notes

- Ensure PostgreSQL is running before starting the backend.
- If the API cannot connect, verify the connection string in `backend/.env`.
- The frontend will automatically read `VITE_API_URL` from `frontend/.env`.
