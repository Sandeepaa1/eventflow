# EventFlow — Event Management & Ticketing Platform

EventFlow is a modern full-stack event discovery, ticket booking, and event management platform structured as a monorepo.

## Repository Structure

```text
eventflow/
├── eventflow-frontend/   # React 19 + Vite 8 + React Router v7 + Axios + Lucide Icons
└── eventflow-backend/    # Spring Boot REST API (planned)
```

## Frontend Highlights

- **Role-Based Access Control (RBAC):** Supports `ADMIN`, `ORGANIZER`, and `ATTENDEE` roles with protected routes and a `403 Access Denied` screen.
- **Public & Attendee Experience:** Landing page, event discovery with search/category/sort filters, event details with live ticket booking, and **My Bookings** with cancellation confirmation.
- **Organizer Workspace (`/dashboard`):** KPI overview, create/edit/delete own events (with cover image upload, URL input, or preset covers), event details popup modal, and attendee bookings view.
- **Admin Control Panel (`/admin`):** Platform KPIs, user & role management (with self-account protection), event approval queue (`PENDING` / `APPROVED` / `REJECTED`), featured toggle, and all platform bookings.
- **Industry-Standard UI:** Indigo & Slate design tokens, `Plus Jakarta Sans` & `Inter` typography, `lucide-react` icons, and reusable confirmation/details modals.
- **Spring Boot Ready:** Centralized Axios client with JWT Bearer token interceptor and mock mode toggle via `.env`.

## Getting Started (Frontend)

```bash
cd eventflow-frontend
npm install
npm run dev
```

### Demo Accounts (Mock Mode)
Password for all demo accounts: `password123`

| Role | Email | Default Route |
| :--- | :--- | :--- |
| **Admin** | `admin@eventflow.lk` | `/admin` |
| **Organizer** | `organizer@eventflow.lk` | `/dashboard` |
| **Attendee** | `user@eventflow.lk` | `/events` |

## Connecting the Spring Boot Backend

Update `eventflow-frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_USE_MOCK=false
```
