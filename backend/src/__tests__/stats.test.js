const request = require('supertest');
const express = require('express');
const statsRoutes = require('../routes/stats');
// Import the wrapper function to create the app
const createTestApp = require('../tests/helper/test-app');
let app = createTestApp(statsRoutes, '/api/stats')

describe('Stats Routes', () => {
  it('GET api/stats with success return 200', async () => {
      const res = await request(app).get('/api/stats');
      expect(res.statusCode).toBe(200);
      expect(res.body).toHaveProperty('total');
      expect(res.body).toHaveProperty('averagePrice');
  });
});
