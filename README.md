# HIDIG Technologies — Corporate Website & Admin Platform

**Headline:** *Technology That Moves Businesses Forward.*
**Location:** Wajir, Kenya

A full-stack corporate website, creative design showcase, and CMS control plane built for **HIDIG Technologies**.

---

## Technology Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide React, Framer Motion, React Hook Form, Zod, TanStack Query
- **Backend:** Node.js, Express.js, TypeScript, REST API (`/api/v1`), JWT + HTTP-only Cookie Authentication, Zod Validation, Helmet, CORS, CSRF Origin Guard, Rate Limiting, Multer, Nodemailer
- **Database:** PostgreSQL + Prisma ORM
- **Deployment:** Docker, Nginx, Cloudflare-ready HTTPS & caching architecture

---

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and optional SMTP credentials.
3. Generate Prisma Client, run migrations, and seed HIDIG Technologies data:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   npm run prisma:seed
   ```
4. Start development servers:
   ```bash
   npm run dev:server
   npm run dev
   ```

- **Public Website:** `http://localhost:5173/`
- **Admin Dashboard:** `http://localhost:5173/admin/login`

---

## Verification Scripts

- `npm run typecheck:all` — TypeScript check for `client` and `server`
- `npm run lint` — ESLint check for `client`
- `npm run build:all` — Production build for `client` and `server`
- `npm run test:server` — Express security, auth, validation & CSRF integration tests

## Documentation

- [Design System & Tokens](docs/design-system.md)
- [Backend Architecture & API Reference](docs/backend-api.md)
- [Production Deployment, HTTPS & Backups](docs/deployment.md)
- [Production QA & Launch Checklist](docs/qa-checklist.md)
