# Dayah Technologies — Backend & Database Guide

## 1. Architecture Overview

The backend follows a modular layered architecture under `server/src/`:

```
Routes -> Controllers -> Services -> Repositories -> Prisma (PostgreSQL)
```

- **Routes (`*.routes.ts`)**: Express route definitions, rate limiters, Zod validation middleware, and JWT/RBAC guards.
- **Controllers (`*.controller.ts`)**: Thin HTTP adapters extracting params/queries and formatting responses via `sendSuccess`.
- **Services (`*.service.ts`)**: Business rules, password hashing, token lifecycle, activity logging, and email dispatch.
- **Repositories (`*.repository.ts`)**: Isolated Prisma queries and transactions.

All responses follow a consistent JSON envelope:

```json
{
  "success": true,
  "message": "Optional message",
  "data": {},
  "meta": { "page": 1, "limit": 12, "total": 24, "totalPages": 2 }
}
```

Errors return:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": {}
  }
}
```

---

## 2. Database Setup (PostgreSQL + Prisma)

1. Copy `.env.example` to `.env` at the repository root and set a valid PostgreSQL connection string:
   ```env
   DATABASE_URL="postgresql://postgres:password@localhost:5432/dayah_technologies?schema=public"
   ```
2. Ensure strong secrets are configured for `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` (required in production).

---

## 3. Migrations

Generate the Prisma Client and create/apply the initial PostgreSQL migration:

```bash
npm run prisma:generate
npm run prisma:migrate
```

For production deployments, apply committed migrations with:

```bash
npx prisma migrate deploy --schema=prisma/schema.prisma
```

---

## 4. Seeding Initial Data

Populate roles (`SUPER_ADMIN`, `ADMIN`, `EDITOR`), the initial admin account (from `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`), service categories, 12 services, demo showcase projects, 10 industries, sample insights, website settings, and SEO metadata:

```bash
npm run prisma:seed
```

Change the seeded admin password immediately after first login.

---

## 5. Starting the Backend

Development mode (hot reload with `tsx`):

```bash
npm run dev:server
```

Production build and start:

```bash
npm run build:server
npm --workspace=server run start
```

Health check endpoint:

- `GET /api/v1/health`

---

## 6. API Endpoints (`/api/v1`)

### Authentication
- `POST /api/v1/auth/login` — Authenticate and set HTTP-only `accessToken` & `refreshToken` cookies
- `POST /api/v1/auth/refresh` — Rotate refresh token and issue a new access token
- `POST /api/v1/auth/logout` — Revoke refresh token and clear cookies
- `GET /api/v1/auth/me` — Current authenticated user (`requireAuth`)

### Users (Admin)
- `GET /api/v1/users` — Paginated, searchable, filterable user list
- `POST /api/v1/users` — Create user with hashed password & assigned role
- `PATCH /api/v1/users/:id` — Update user role, name, password, or active status
- `DELETE /api/v1/users/:id` — Delete user

### Categories & Tags
- `GET /api/v1/categories/:type` (`service | project | blog | tag`)
- `POST /api/v1/categories/:type`, `PATCH /api/v1/categories/:type/:id`, `DELETE /api/v1/categories/:type/:id`

### Services
- `GET /api/v1/services` — Public published services (pagination, search, category filter, sorting)
- `GET /api/v1/services/:slug` — Public service detail
- `GET /api/v1/services/admin/all`, `POST /api/v1/services`, `PATCH /api/v1/services/:id`, `DELETE /api/v1/services/:id`

### Portfolio / Projects
- `GET /api/v1/projects` — Public published projects (pagination, search, category/featured filter, sorting)
- `GET /api/v1/projects/:slug` — Public project detail
- `GET /api/v1/projects/admin/all`, `POST /api/v1/projects`, `PATCH /api/v1/projects/:id`, `DELETE /api/v1/projects/:id`

### Industries & Team
- `GET /api/v1/industries`, `GET /api/v1/industries/admin/all`, `POST/PATCH/DELETE /api/v1/industries`
- `GET /api/v1/team`, `GET /api/v1/team/admin/all`, `POST/PATCH/DELETE /api/v1/team`

### Blog / Insights
- `GET /api/v1/blog` — Public published articles
- `GET /api/v1/blog/:slug` — Public article detail
- `GET /api/v1/blog/admin/all`, `POST /api/v1/blog`, `PATCH /api/v1/blog/:id`, `DELETE /api/v1/blog/:id`

### Contact Inquiries
- `POST /api/v1/inquiries` — Public validated submission (rate-limited, honeypot-protected, persisted to PostgreSQL, triggers email notification)
- `GET /api/v1/inquiries`, `PATCH /api/v1/inquiries/:id`, `DELETE /api/v1/inquiries/:id`

### Careers & Applications
- `GET /api/v1/careers/jobs` — Public open job listings
- `POST /api/v1/careers/applications` — Public validated job/general application submission
- `GET /api/v1/careers/jobs/admin/all`, `POST/PATCH/DELETE /api/v1/careers/jobs`
- `GET /api/v1/careers/applications`, `PATCH /api/v1/careers/applications/:id`

### Media, Website Settings, SEO & Dashboard Overview
- `GET /api/v1/media`, `POST /api/v1/media` (multipart `file` upload with MIME & size validation), `DELETE /api/v1/media/:id`
- `GET /api/v1/settings`, `PUT /api/v1/settings`
- `GET /api/v1/settings/seo`, `GET /api/v1/settings/seo/lookup`, `PUT /api/v1/settings/seo`, `DELETE /api/v1/settings/seo/:id`
- `GET /api/v1/settings/dashboard/overview` — Real database counts & recent activity logs

