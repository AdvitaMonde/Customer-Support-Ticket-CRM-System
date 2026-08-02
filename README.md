# SupportDesk — Customer Support Ticket CRM

A full-stack MERN customer support ticket system with Firebase authentication,
role-based access (Customer / Support Agent), a searchable & filterable ticket
table, a notes timeline, and a dashboard with Chart.js analytics.

**Stack:** React + Vite + Tailwind CSS (frontend) · Node.js + Express (backend)
· MongoDB Atlas + Mongoose (database) · Firebase Authentication

---

## 1. Project Structure

```
support-crm/
├── backend/
│   ├── config/          # DB + Firebase Admin setup
│   ├── controllers/      # Route handlers (business logic)
│   ├── middleware/       # auth, role guard, error handler
│   ├── models/           # Mongoose schemas: User, Ticket, Note, Counter
│   ├── routes/           # Express routers
│   ├── utils/             # asyncHandler, ApiError, ticket ID generator
│   ├── validators/       # express-validator rule sets
│   └── server.js
└── frontend/
    └── src/
        ├── components/    # Navbar, Sidebar, badges, dialogs, cards...
        ├── context/       # AuthContext, ThemeContext
        ├── hooks/         # useAuth, useDebounce
        ├── layouts/       # DashboardLayout, AuthLayout
        ├── pages/         # Login, Register, Dashboard, Tickets, ...
        └── services/      # axios instance + API calls
```

---

## 2. Prerequisites

- Node.js 18+
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- A [Firebase](https://console.firebase.google.com) project

---

## 3. MongoDB Atlas Setup

1. Create a free cluster at MongoDB Atlas.
2. Create a database user (Database Access) and note the username/password.
3. Under Network Access, allow your IP (or `0.0.0.0/0` for development).
4. Copy the connection string — it looks like:
   `mongodb+srv://<username>:<password>@cluster0.mongodb.net/support-crm?retryWrites=true&w=majority`
5. Paste it into `backend/.env` as `MONGO_URI`.

---

## 4. Firebase Setup

### 4a. Client (frontend) config
1. Go to the Firebase Console → create a project.
2. Project Settings → General → "Your apps" → add a Web app.
3. Copy the config values into `frontend/.env` (`VITE_FIREBASE_*` keys).
4. Authentication → Sign-in method → enable **Email/Password** and **Google**.

### 4b. Admin SDK (backend) config
1. Project Settings → Service Accounts → **Generate new private key**.
2. This downloads a JSON file containing `project_id`, `client_email`, `private_key`.
3. Copy those three values into `backend/.env`:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_CLIENT_EMAIL`
   - `FIREBASE_PRIVATE_KEY` (keep the `\n` sequences literally — the app converts them at runtime)

**Never commit the service account JSON or your `.env` files.**

---

## 5. Environment Variables

Copy the example files and fill in your own values:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

See each `.env.example` file for the full list of variables.

---

## 6. Running the Backend

```bash
cd backend
npm install
npm run dev        # starts on http://localhost:5000 (nodemon)
# or: npm start
```

Health check: `GET http://localhost:5000/api/health`

---

## 7. Running the Frontend

```bash
cd frontend
npm install
npm run dev         # starts on http://localhost:5173
```

---

## 8. User Roles

Every new sign-up is created with the role `customer` by default. To make
someone a **Support Agent**, manually update their document in MongoDB Atlas
(Collections → `users` → edit the `role` field to `"agent"`), or build an
admin script that does this for trusted accounts. This is an intentional
security decision — role elevation should never be self-service from the
frontend.

---

## 9. API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public (valid Firebase token) | Create user in MongoDB after Firebase sign-up |
| POST | `/api/auth/login` | Public (valid Firebase token) | Sync/return user after Firebase sign-in |
| POST | `/api/auth/google` | Public (valid Firebase token) | Sync/return user after Google sign-in |
| GET | `/api/auth/profile` | Authenticated | Get current user profile |
| PUT | `/api/auth/profile` | Authenticated | Update name / photo |
| GET | `/api/auth/agents` | Agent | List all support agents |
| POST | `/api/tickets` | Authenticated | Create a ticket |
| GET | `/api/tickets` | Authenticated | List tickets (search, filter, sort, paginate) |
| GET | `/api/tickets/:id` | Authenticated (owner or agent) | Ticket details + notes |
| PUT | `/api/tickets/:id` | Authenticated (owner or agent) | Update ticket |
| DELETE | `/api/tickets/:id` | Agent | Delete ticket |
| POST | `/api/tickets/:id/notes` | Agent | Add an internal note |
| GET | `/api/dashboard/stats` | Authenticated | Aggregate stats for dashboard |

All endpoints (except the initial Firebase-token-based sync) require a valid
Firebase ID token in the `Authorization: Bearer <token>` header, which the
frontend's axios interceptor attaches automatically.

---

## 10. Security Measures

- **Helmet** — sensible HTTP security headers
- **CORS** — restricted to `CLIENT_URL`
- **express-rate-limit** — 300 requests / 15 min per IP by default
- **express-mongo-sanitize** — strips `$`/`.` operators from user input to prevent NoSQL injection
- **xss-clean** — sanitizes request data against XSS payloads
- **express-validator** — server-side validation on every mutating endpoint (never trusts the frontend)
- **Firebase ID token verification** on every protected route via Admin SDK
- **Role-based authorization** middleware for agent-only actions
- Environment variables for all secrets — nothing is hardcoded

---

## 11. Deployment

### Backend → Render
1. Push this repo to GitHub.
2. Render → New → Web Service → connect the repo, root directory `backend`.
3. Build command: `npm install` · Start command: `npm start`.
4. Add all `backend/.env` variables in Render's Environment tab.
5. Set `CLIENT_URL` to your deployed Vercel URL once you have it.

### Frontend → Vercel
1. Vercel → New Project → import the repo, root directory `frontend`.
2. Framework preset: Vite.
3. Add all `frontend/.env` variables (`VITE_*`) in Vercel's Environment Variables.
4. Set `VITE_API_BASE_URL` to your deployed Render backend URL + `/api`.
5. Deploy.

### Database → MongoDB Atlas
Already covered in section 3 — make sure Network Access allows Render's
outbound IPs (or `0.0.0.0/0`).

---

## 12. Feature Checklist

- [x] Firebase email/password + Google authentication, protected routes, session persistence
- [x] Role-based access (customer / agent) stored in MongoDB
- [x] Ticket CRUD with auto-generated `TKT-0001` style IDs
- [x] Search, filters (status/priority/category), sorting, pagination
- [x] Responsive table (desktop) + card view (mobile)
- [x] Ticket details page with notes timeline
- [x] Dashboard with stat cards and Chart.js status/priority charts
- [x] Dark/light theme, persisted in localStorage
- [x] React Hook Form validation + Express Validator backend validation
- [x] Centralized error handling, 404 page, toast notifications, skeleton loaders, empty states
- [x] Security middleware (Helmet, CORS, rate limiting, sanitization)
- [x] Print ticket
- [ ] CSV export, email notifications, infinite scroll — good next steps, not included in this pass to keep the codebase focused and fully working end-to-end

---

## 13. Tech Notes for Reviewers

- Ticket IDs are generated atomically via a `Counter` collection (`findOneAndUpdate` with `$inc`), which avoids race conditions under concurrent ticket creation — safer than counting existing documents.
- The frontend never talks to MongoDB directly; every request goes through the Express API, which independently re-validates everything the frontend already validated.
- `req.user` is populated server-side from the verified Firebase token + MongoDB lookup, so a customer cannot spoof the `agent` role by editing frontend state.
