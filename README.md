# Resume Builder Workspace

This workspace has two main folders:

- `resume_builder_frontend` - Next.js (App Router) frontend
- `resume_builder_backend` - Node.js/Express backend workspace

## Folder Overview

### `resume_builder_frontend`

- Next.js `15.4.5`, React `19`, Tailwind CSS `4`
- Main routes include:
  - `/` landing page
  - `/auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/callback`
  - `/dashboard`
  - `/resume/editor`
  - `/reports`, `/reports/submit`, `/reports/[id]`
  - `/admin/*` (users, templates, reports, analytics, settings, resumes)
- API client is in `src/utils/axios.js`

### `resume_builder_backend`

Contains 3 backend apps:

- `main_backend` (primary consolidated API, includes tests)
- `users` (auth/search focused service)
- `resume_builder` (resume/template/certificate focused service)

`main_backend` has the most complete integrated API surface and matches most frontend routes.

## Tech Stack

- Frontend: Next.js, React, Axios, Framer Motion
- Backend: Express, Mongoose, JWT auth, Passport Google OAuth, Redis, Nodemailer, ImageKit
- AI: Gemini API integration for resume generation/analysis

## Quick Start (Recommended)

Run `main_backend` + `resume_builder_frontend`.

### 1) Start Backend (`main_backend`)

```powershell
cd resume_builder_backend/main_backend
npm install
```

Create `.env` in `resume_builder_backend/main_backend`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/resume_builder
FRONTEND_URL=http://localhost:3000

JWT_SECRET=your_jwt_secret
JWT_EXPIRATION=1h
JWT_RESET_KEY=your_jwt_reset_key
JWT_RESET_EXPIRATION=15m
JWT_LOCAL_KEY=your_jwt_local_key
JWT_LOCAL_EXPIRATION=5m

ENCRYPT_SECRET=your_encrypt_secret

REDIS_HOST=127.0.0.1
REDIS_PORT=6379
REDIS_PASSWORD=

EMAIL_USER=you@example.com
EMAIL_PASS=your_email_app_password

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id

GEMINI_API_URL=https://your-gemini-endpoint
GEMINI_API_KEY=your-gemini-api-key
```

Run server:

```powershell
npm run dev
```

### 2) Start Frontend

```powershell
cd resume_builder_frontend
npm install
```

Create `.env.local` in `resume_builder_frontend`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Run frontend:

```powershell
npm run dev
```

Open `http://localhost:3000`.

## Main Backend API Groups (`main_backend`)

- `GET /` health check
- `/api/auth/*` authentication, profile, OTP, refresh token, OAuth
- `/api/admin/*` admin dashboard/users/templates/analytics/settings
- `/api/search/:query`, `/api/userdata/:id` user search endpoints
- `/api/resume-templates/*` resume template management
- `/api/template-submission/*` community template submissions
- `/api/reports/*` report submission + admin actions
- `/api/resume/*` AI resume build/update/list

## Tests

Only `main_backend` includes tests:

```powershell
cd resume_builder_backend/main_backend
npm test
```

## Optional: Run Other Backend Services

If you want to run microservice-style folders too, set unique ports (all default to `3000` in code).

- `resume_builder_backend/users`
- `resume_builder_backend/resume_builder`

Example (PowerShell):

```powershell
cd resume_builder_backend/users
npm install
$env:PORT=5001
npm run dev
```

```powershell
cd resume_builder_backend/resume_builder
npm install
$env:PORT=5002
npm run dev
```

## Notes

- Frontend `src/utils/axios.js` currently uses hardcoded `baseURL: "http://localhost:5000"`.
  - If backend URL changes, update this file (or switch to `NEXT_PUBLIC_API_URL` there).
- Some frontend calls reference `/api/user-resume/...` routes that are not present in current backend route files, so those screens may require route alignment.
