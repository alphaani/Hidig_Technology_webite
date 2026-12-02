# Dayah Technologies — Production Deployment, Domain, HTTPS & Backup Guide

## 1. Production Environment Variables

Configure `.env` (never commit `.env` to Git):

| Variable | Requirement | Description |
| --- | --- | --- |
| `NODE_ENV` | `production` | Enables strict cookie security, hides stack traces |
| `PORT` | `5000` | Express HTTP port |
| `CLIENT_ORIGIN` | `https://yourdomain.com` | Exact allowed origin for CORS and CSRF guard |
| `DATABASE_URL` | PostgreSQL URI | Production PostgreSQL connection string |
| `JWT_ACCESS_SECRET` | 32+ random chars | Signing key for short-lived access tokens |
| `JWT_REFRESH_SECRET` | 32+ random chars | Signing key for rotating refresh tokens |
| `SMTP_HOST` / `SMTP_PORT` | SMTP relay | Outbound mail server for inquiry notifications |
| `SMTP_USER` / `SMTP_PASS` | Secret credentials | Authenticated SMTP credentials |
| `CONTACT_RECEIVER_EMAIL` | Company inbox | Target email for new project inquiries |
| `VITE_API_BASE_URL` | `/api/v1` (behind Nginx) | Frontend API base URL |
| `VITE_SITE_URL` | `https://yourdomain.com` | Canonical domain for SEO |

---

## 2. PostgreSQL Setup & Migrations

1. Provision a PostgreSQL 16+ database and dedicated least-privilege database user.
2. Apply committed Prisma migrations:
   ```bash
   npx prisma migrate deploy --schema=prisma/schema.prisma
   ```
3. Run the initial seed once (idempotent via `upsert`):
   ```bash
   npm run prisma:seed
   ```
4. Immediately sign in to `/admin/login` and update the seeded admin password.

---

## 3. Manual Frontend & Backend Production Build

```bash
npm ci
npm run prisma:generate
npm run build:all
```

- **Frontend artifacts:** `client/dist/` (serve via Nginx, Cloudflare Pages, or static CDN with SPA fallback to `index.html`).
- **Backend entrypoint:** `node server/dist/server.js` (run under `systemd`, PM2, or Docker).

---

## 4. Docker Compose Production Stack

Services in `docker-compose.yml`:
- `postgres` (`postgres:16-alpine`) with persistent `dayah_pgdata` volume and healthcheck
- `server` (`docker/Dockerfile.server`) serving `/api/v1` and `/uploads`
- `client` (`docker/Dockerfile.client` + `docker/nginx.conf`) serving the built Vite SPA and proxying `/api/*` & `/uploads/*`

Launch:
```bash
docker compose up -d --build
docker compose exec server npx prisma migrate deploy --schema=prisma/schema.prisma
docker compose exec server npx tsx prisma/seed.ts
```

---

## 5. Domain Configuration, HTTPS & Cloudflare

1. Point `A`/`AAAA` DNS records for `yourdomain.com` and `www.yourdomain.com` to your production reverse proxy / load balancer IP.
2. Terminate TLS with **Let's Encrypt** (`certbot`) on Nginx or enable **Cloudflare Full (Strict)** SSL with an Origin Certificate.
3. Redirect all `http://` traffic to `https://` and enable HSTS (`Strict-Transport-Security`).
4. Set `CLIENT_ORIGIN="https://yourdomain.com"` so CORS and `httpOnly` / `secure` / `sameSite=lax` cookies operate properly over HTTPS.
5. Configure Cloudflare Cache Rules:
   - **Bypass cache** for `/api/*` and `/admin*`.
   - **Cache aggressively** for hashed static bundles (`/assets/*`).

---

## 6. Database & Media Backup Recommendations

- **Automated Daily PostgreSQL Backups:** Schedule `pg_dump --format=custom` nightly and ship encrypted snapshots to off-site object storage (e.g., S3 / Cloudflare R2) with 30-day retention:
  ```bash
  pg_dump -Fc "$DATABASE_URL" > "dayah_backup_$(date +%F).dump"
  ```
- **Restore Verification:** Periodically test restoring a dump into a staging database using `pg_restore`.
- **Uploaded Media Backups:** Back up the `dayah_uploads` Docker volume (or `server/uploads/` directory) alongside database snapshots.
