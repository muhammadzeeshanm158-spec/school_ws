import request from 'supertest';
import app from '../app.js';

describe('Gallery API', () => {
  test('GET /api/gallery - sab photo lao', async () => {
    const res = await request(app).get('/api/gallery');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});