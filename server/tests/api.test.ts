import assert from 'node:assert/strict';
import http from 'node:http';
import test, { after, before } from 'node:test';
import { createApp } from '../src/createApp.js';
import { buildPaginationMeta, buildSafeOrderBy, parseListQuery } from '../src/utils/queryParams.js';

let server: http.Server;
let baseUrl = '';

before(async () => {
  const app = createApp();
  await new Promise<void>((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (address && typeof address === 'object') {
        baseUrl = `http://127.0.0.1:${address.port}/api/v1`;
      }
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  }
});

test('GET /api/v1/health returns structured envelope and security headers', async () => {
  const res = await fetch(`${baseUrl}/health`);
  const body = (await res.json()) as {
    success: boolean;
    data: { service: string; version: string };
  };

  assert.equal(res.status, 200);
  assert.equal(body.success, true);
  assert.equal(body.data.service, 'hidig-technologies-api');
  assert.equal(body.data.version, 'v1');
  assert.ok(res.headers.get('x-content-type-options'));
});

test('Protected admin endpoints return 401 when unauthenticated', async () => {
  const protectedRoutes = [
    '/auth/me',
    '/inquiries',
    '/projects/admin/all',
    '/services/admin/all',
    '/blog/admin/all',
    '/users',
    '/media',
    '/media/status',
    '/settings/dashboard/overview',
    '/settings/integrations',
  ];

  for (const route of protectedRoutes) {
    const res = await fetch(`${baseUrl}${route}`);
    const body = (await res.json()) as { success: boolean; error: { code: string } };
    assert.equal(res.status, 401, `Expected 401 on ${route}`);
    assert.equal(body.success, false);
    assert.equal(body.error.code, 'UNAUTHORIZED');
  }

  const replyRes = await fetch(`${baseUrl}/inquiries/00000000-0000-0000-0000-000000000000/reply`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ subject: 'Hello', message: 'Verification body' }),
  });
  assert.equal(replyRes.status, 401);
});

test('POST /api/v1/inquiries validates required fields and rejects invalid input', async () => {
  const res = await fetch(`${baseUrl}/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'A',
      email: 'not-an-email',
      serviceInterested: '',
      subject: 'Hi',
      message: 'short',
    }),
  });
  const body = (await res.json()) as { success: boolean; error: { code: string } };
  assert.equal(res.status, 400);
  assert.equal(body.success, false);
  assert.equal(body.error.code, 'VALIDATION_ERROR');
});

test('POST /api/v1/inquiries rejects honeypot spam payload', async () => {
  const res = await fetch(`${baseUrl}/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      serviceInterested: 'Web Development',
      subject: 'Project Inquiry',
      message: 'This is a valid length message body for testing.',
      websiteTrap: 'https://spam.example',
    }),
  });
  const body = (await res.json()) as { success: boolean; error: { code: string } };
  assert.equal(res.status, 400);
  assert.equal(body.success, false);
});

test('POST /api/v1/careers/applications rejects invalid application payload', async () => {
  const res = await fetch(`${baseUrl}/careers/applications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Candidate',
      email: 'invalid-email',
      discipline: 'Engineering',
      coverNote: 'Too short',
    }),
  });
  const body = (await res.json()) as { success: boolean; error: { code: string } };
  assert.equal(res.status, 400);
  assert.equal(body.success, false);
  assert.equal(body.error.code, 'VALIDATION_ERROR');
});

test('Unknown API endpoint returns 404 ROUTE_NOT_FOUND', async () => {
  const res = await fetch(`${baseUrl}/does-not-exist`);
  const body = (await res.json()) as { success: boolean; error: { code: string } };
  assert.equal(res.status, 404);
  assert.equal(body.success, false);
  assert.equal(body.error.code, 'ROUTE_NOT_FOUND');
});

test('CSRF origin guard blocks untrusted cross-origin state-changing requests', async () => {
  const res = await fetch(`${baseUrl}/inquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://untrusted-origin.example',
    },
    body: JSON.stringify({}),
  });
  const body = (await res.json()) as { success: boolean; error: { code: string } };
  assert.equal(res.status, 403);
  assert.equal(body.success, false);
  assert.equal(body.error.code, 'FORBIDDEN');
});

test('queryParams helpers enforce safe pagination and sorting', () => {
  const parsed = parseListQuery({ page: '2', limit: '20', sortBy: 'injectedField', sortOrder: 'asc' });
  assert.equal(parsed.page, 2);
  assert.equal(parsed.limit, 20);

  const safeOrder = buildSafeOrderBy(parsed.sortBy, parsed.sortOrder, ['createdAt', 'title'], 'createdAt');
  assert.deepEqual(safeOrder, { createdAt: 'asc' });

  const meta = buildPaginationMeta(2, 20, 45);
  assert.deepEqual(meta, { page: 2, limit: 20, total: 45, totalPages: 3 });
});

test('Public PostgreSQL endpoints return valid HIDIG services and projects collections', async () => {
  const rootUrl = baseUrl.replace(/\/api\/v1$/, '');
  const rootRes = await fetch(`${rootUrl}/`);
  const rootBody = (await rootRes.json()) as {
    success: boolean;
    data: { database: string };
  };
  assert.equal(rootRes.status, 200);
  assert.equal(rootBody.success, true);
  assert.equal(rootBody.data.database, 'connected');

  const healthRes = await fetch(`${baseUrl}/health`);
  const healthBody = (await healthRes.json()) as {
    success: boolean;
    data: { database: string };
  };
  assert.equal(healthRes.status, 200);
  assert.equal(healthBody.data.database, 'connected');

  const svcRes = await fetch(`${baseUrl}/services?limit=50`);
  const svcBody = (await svcRes.json()) as {
    success: boolean;
    data: Array<{ slug: string }>;
  };
  assert.equal(svcRes.status, 200);
  assert.equal(svcBody.success, true);
  assert.ok(Array.isArray(svcBody.data) && svcBody.data.length > 0, 'Expected live PostgreSQL services list');

  const projRes = await fetch(`${baseUrl}/projects?limit=50`);
  const projBody = (await projRes.json()) as {
    success: boolean;
    data: Array<{ slug: string }>;
  };
  assert.equal(projRes.status, 200);
  assert.equal(projBody.success, true);
  assert.ok(Array.isArray(projBody.data) && projBody.data.length > 0, 'Expected live PostgreSQL projects list');
});

