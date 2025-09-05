const request = require('supertest');
const express = require('express');
const statsRoutes = require('../routes/items');
// Import the wrapper function to create the app
const createTestApp = require('../tests/helper/test-app');
let app = createTestApp(statsRoutes, '/api/items')

const testID = 1;
const invalidTestID = 0;
const testData = {
    "name": "Test Name",
    "category": "Test Category",
    "price": 100
};

describe('Items Routes', () => {
    it('GET api/items with success returns status 200 and an array', async () => {
        const res = await request(app).get('/api/items');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body.items)).toBe(true);
    });

    it('GET api/items?q=o&page=1&limit=2 with success returns status 200 and an array', async () => {
        const res = await request(app).get('/api/items?q=o&page=1&limit=2');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body.items)).toBe(true);
    });

    it(`GET api/items/${testID} with success returns status 200 and object with id `, async () => {
        const res = await request(app).get(`/api/items/${testID}`);
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('id', testID);
    });

    it(`GET api/items/${invalidTestID} with error returns status 404`, async () => {
        const res = await request(app).get(`/api/items/${invalidTestID}`);
        expect(res.statusCode).toBe(404);
    });

    it('POST /api/items with success returns status 201', async () => {
        const res = await request(app).post('/api/items').send(testData);
        expect(res.statusCode).toBe(201);
    });
});
