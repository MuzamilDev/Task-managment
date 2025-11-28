const request = require('supertest');
const app = require('../server'); // Assuming your main Express app is exported from server.js

// Mock the MongoDB connection
jest.mock('../config/db', () => () => console.log('Mock DB connected'));
describe('POST /api/v1/tasks', () => {
    it('should return 400 if title is missing', async () => {
        // Send a request without the required 'title' field
        const res = await request(app)
            .post('/api/v1/tasks')
            .send({
                description: 'Test description',
                status: 'Pending'
            });

        // express-validator
        expect(res.statusCode).toEqual(400); 
        expect(res.body).toHaveProperty('error');
    });
});

// against your real controller, you must ensure
// your `server.js` exports the express `app` instance: `module.exports = app;`