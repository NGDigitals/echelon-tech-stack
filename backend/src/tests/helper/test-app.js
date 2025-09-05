const express = require('express');

// Utility function to create app for each module test
// This is necessary because testing express Router() 
// cannot be tested directly using Supertest
// It must be mounted on an Express app.
// This can be done by wrapping it inside an app
const createTestApp = (router, basePath = '/') => {
    const app = express();
    app.use(express.json());
    app.use(basePath, router);
    return app;
}

module.exports = createTestApp;
