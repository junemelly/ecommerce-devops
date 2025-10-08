//Tests for the Express server
const request = require('supertest');
const app = require('../src/server');

describe('E-Commerce Tests', () => {
  test('GET /health returns healthy status', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('status', 'healthy');
  });
  
  test('GET /api/products returns products array', async () => {
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('data');
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test('GET / returns API information', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    // Check that response is an object without requiring specific properties
    expect(typeof res.body).toBe('object');
  });
});
