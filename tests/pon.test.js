const request = require('supertest');
const app = require('../src/server');

describe('GET /', () => {
    it('returns "KT3 App"', async () => {
        const res = await request(app).get('/');
        expect(res.status).toBe(200);
        expect(res.text).toBe('КТ3 APP');
    });
});

describe('GET /health', () => {
    it('returns { status: "ok" } as JSON', async () => {
        const res = await request(app).get('/health');
        expect(res.status).toBe(200);
        expect(res.headers['content-type']).toMatch(/json/);
        expect(res.body).toEqual({ status: 'OK' });
    });
});

describe('unknown route', () => {
    it('returns 404', async () => {
        const res = await request(app).get('/nope');
        expect(res.status).toBe(404);
    });
});