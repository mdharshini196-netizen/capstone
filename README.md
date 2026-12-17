# Women Support and Awareness Portal (MERN)

A full-stack web app where anyone can browse, search and filter information on women's rights, government schemes, helplines and support organisations. An administrator logs in to add, edit and delete that information.

- **Visitor (no login):** browse, search by title, filter by category, view details
- **Admin (login):** add, edit, delete resources and see them all in a table

**Stack:** MongoDB + Mongoose, Express, React (Vite) + React Router, Node.js, JWT, bcrypt.

```
women-support-portal/
├── server/   Express API, Mongoose models, auth, seed scripts
└── client/   React app (Vite)
```

## Run locally

Prerequisites: Node.js 18+, and either local MongoDB or a MongoDB Atlas connection string.

### 1. Server
```bash
cd server
npm install
cp .env.example .env        # then edit MONGO_URI, JWT_SECRET, ADMIN_* values
npm run create-admin        # creates the one admin account (run once)
npm run seed                # adds 8 sample resources
npm run dev                 # http://localhost:5000
```

### 2. Client
```bash
cd client
npm install
cp .env.example .env        # VITE_API_URL=http://localhost:5000/api
npm run dev                 # http://localhost:5173
```
Admin login page: `http://localhost:5173/admin/login`

## Environment variables

| File | Variable | Purpose |
|---|---|---|
| server/.env | `PORT` | API port |
| server/.env | `MONGO_URI` | MongoDB connection string |
| server/.env | `JWT_SECRET` | Secret used to sign tokens (use a long random value) |
| server/.env | `JWT_EXPIRES_IN` | Token lifetime, e.g. `1d` |
| server/.env | `CLIENT_URL` | Frontend URL allowed by CORS |
| server/.env | `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Used only by `npm run create-admin` |
| client/.env | `VITE_API_URL` | Base URL of the API, ending in `/api` |

`.env` files are git-ignored. Only the `.env.example` files are committed.

## Database design

**Admin** `name` (required, min 2), `email` (required, unique, valid format), `password` (required, min 6, bcrypt-hashed, never returned), `role` (`admin`).

**Resource** `title` (required, 3-150), `category` (required, one of the 4 categories), `description` (required, min 20), `contactNumber` (optional, phone characters only), `websiteLink` (optional, valid http/https URL), `dateAdded` (set automatically).

## API reference (test each in Postman)

Base URL: `http://localhost:5000/api`. Protected routes need the header `Authorization: Bearer <token>`.

| Method | Endpoint | Access | Notes |
|---|---|---|---|
| POST | `/auth/login` | Public | Body `{ "email": "...", "password": "..." }` returns `{ token, admin }` |
| GET | `/auth/me` | Admin | Confirms the token is valid |
| GET | `/resources` | Public | Optional `?search=helpline&category=Helplines` |
| GET | `/resources/:id` | Public | 404 if not found, 400 for a bad ID |
| POST | `/resources` | Admin | Body below |
| PUT | `/resources/:id` | Admin | Same body shape, validated again |
| DELETE | `/resources/:id` | Admin | |

Sample POST body:
```json
{
  "title": "Sample Helpline",
  "category": "Helplines",
  "description": "A sample description that is longer than twenty characters.",
  "contactNumber": "1091",
  "websiteLink": "https://example.org"
}
```

**Postman test checklist**
1. Login with correct credentials: 200 and a token. Wrong password: 401.
2. `GET /resources` without a token: 200 with 8 items. Try `?category=Helplines` and `?search=women`.
3. `POST /resources` without a token: 401. With the token: 201.
4. `POST` with a 10-character description: 400 with a validation message. Repeat with a bad category and a bad website link.
5. `PUT` and `DELETE` with and without a token, and with an unknown ID (404).

## Deployment (free tier)

1. **Database:** create a free cluster on MongoDB Atlas, add a database user, allow network access (`0.0.0.0/0` for a demo), copy the connection string into `MONGO_URI`.
2. **Server on Render:** New Web Service from your GitHub repo, root directory `server`, build `npm install`, start `npm start`. Add the server environment variables. Set `CLIENT_URL` to your frontend URL once you have it. Run `npm run create-admin` and `npm run seed` once against Atlas (locally with the Atlas `MONGO_URI`, or in the Render shell).
3. **Client on Vercel or Netlify:** root directory `client`, build `npm run build`, output `dist`. Add `VITE_API_URL=https://<your-render-service>.onrender.com/api`. SPA rewrite files (`vercel.json`, `public/_redirects`) are already included so page refreshes work.
4. Free Render services sleep when idle, so the first request can take about 30 seconds.

## Security notes
- Passwords are hashed with bcrypt; the hash is excluded from query results.
- Tokens are signed with `JWT_SECRET` and verified on every add, edit and delete request. Hiding admin pages in React is only a convenience, the API is what enforces access.
- Request bodies are whitelisted to the known fields; search text is regex-escaped.
- Sample data is for demonstration. Confirm phone numbers and scheme details with the official sources before going live.

## AI tools and best practices

> Edit this section so it reflects the prompts you actually used and what you actually checked. The entries below show the expected level of detail.

| # | Task | Example prompt | How the output was checked |
|---|---|---|---|
| 1 | Code generation: Mongoose schemas | "Create Mongoose schemas for an Admin (name, email, password, role) and a Resource (title, category from 4 fixed values, description min 20 chars, optional contact number, optional valid URL, auto date) with validation messages." | Read every validator; created records in Postman with valid and invalid data and confirmed the 400 messages. |
| 2 | Code generation: JWT auth middleware | "Write Express middleware that verifies a Bearer JWT, loads the admin, and rejects missing or invalid tokens. Hash passwords with bcrypt." | Called protected endpoints with no token, a wrong token and a valid token; checked the password in MongoDB is a hash. |
| 3 | Debugging | "My React list page fetches on every keystroke and shows stale results. Here is my useEffect. What is wrong?" | Reproduced the bug first, applied the debounce/cleanup fix, re-tested fast typing and category switching. |
| 4 | Documentation | "Write a README for this MERN project with setup steps, env variables and API table." | Followed the README on a clean clone; corrected steps that did not work. |

**Practices followed:** never paste real secrets into prompts; read and understand generated code before committing; test every endpoint and form manually; keep secrets in `.env`; commit in small steps.
