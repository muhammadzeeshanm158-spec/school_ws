import request from 'supertest';
import app from '../app.js';

describe('News API', () => {
  test('GET /api/news - sab news lao', async () => {
    const res = await request(app).get('/api/news');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});