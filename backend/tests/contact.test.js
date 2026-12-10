import request from 'supertest';
import app from '../app.js';

let token = '';

beforeAll(async () => {
  // Pehle login karke token lo
  const login = await request(app).post('/api/admin/login').send({
    username: 'admin',
    password: 'admin123'
  });
  token = login.body.token;
});

describe('Contact API', () => {
  test('GET /api/contacts - token ke saath sab contact lao', async () => {
    const res = await request(app)
      .get('/api/contacts')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/contacts - naya contact add karo (public hai)', async () => {
    const res = await request(app).post('/api/contacts').send({
      name: 'Test User',
      email: 'test@gmail.com',
      phone: '03001234567',
      subject: 'Testing',
      message: 'Ye test message hai'
    });
    expect([200, 201]).toContain(res.statusCode);
  });
});