import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

describe('Order API Endpoints', () => {
  it('GET /api/orders - should return all orders', async () => {
    const res = await request(app).get('/api/orders');

    assert.equal(res.status, 200);
    assert.equal(res.body.count, 2);
    assert.equal(Array.isArray(res.body.data), true);
  });

  it('GET /api/orders?status=shipped - should filter orders by status', async () => {
    const res = await request(app).get('/api/orders?status=shipped');

    assert.equal(res.status, 200);
    assert.equal(res.body.count, 1);
    assert.equal(res.body.data[0].id, 'ORD-1001');
  });

  it('GET /api/orders/:id - should return a single order by ID (case-insensitive)', async () => {
    const res = await request(app).get('/api/orders/ord-1002');

    assert.equal(res.status, 200);
    assert.equal(res.body.data.customerName, 'Liam O\'Connor');
  });

  it('GET /api/orders/:id - should return 404 for a non-existent order', async () => {
    const res = await request(app).get('/api/orders/ORD-9999');

    assert.equal(res.status, 404);
    assert.match(res.body.error, /not found/i);
  });
});
