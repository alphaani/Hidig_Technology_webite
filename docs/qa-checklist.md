# Dayah Technologies — Production Launch & QA Checklist

## 1. Environment & Secrets
- [ ] Copy `.env.example` to `.env` and replace all placeholder secrets (`JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `POSTGRES_PASSWORD`).
- [ ] Set `CLIENT_ORIGIN` to the exact production frontend URL (e.g., `https://dayahtech.com`).
- [ ] Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_RECEIVER_EMAIL`.
- [ ] Set `VITE_SITE_URL` and update `client/public/sitemap.xml` canonical host before production deployment.

## 2. Database & Initial Admin Setup
- [ ] Run PostgreSQL migrations: `npm run prisma:migrate` (or `npx prisma migrate deploy --schema=prisma/schema.prisma` in production).
- [ ] Seed roles, services, industries, and initial admin: `npm run prisma:seed`.
- [ ] Sign in at `/admin/login` and immediately change the default seeded admin password.
- [ ] Configure official company email, phone, office location, and social media URLs under `/admin/settings`.

## 3. Content & Portfolio Replacement
- [ ] Replace `Demo Showcase` portfolio projects with real client case studies via `/admin/projects`.
- [ ] Replace `Sample Editorial` insights with original articles via `/admin/blog`.
- [ ] Publish leadership/team profiles via `/admin/team` and active roles via `/admin/careers`.

## 4. Automated Verification Commands
- `npm run typecheck:all` — TypeScript check across `client` and `server`
- `npm run lint` — ESLint check across `client`
- `npm run build:all` — Production Vite + Node TypeScript compilation
- `npm run test:server` — Express security, auth guard, validation, and CSRF integration tests

