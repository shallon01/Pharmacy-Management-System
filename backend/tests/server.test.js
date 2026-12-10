
const { after } = require('node:test');
const db = require('../database');
const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');

const app = require('../app');

test('GET / should return the API welcome message', async () => {
    const response = await request(app).get('/');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(
        response.text,
        'Pharmacy Management System API is running!'
    );
});

test('GET /health should return success status', async () => {
    const response = await request(app).get('/health');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.status, 'success');
    assert.strictEqual(
        response.body.message,
        'Pharmacy Management System is healthy'
    );
});
after(() => {
    db.end();
});