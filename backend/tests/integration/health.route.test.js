const request = require('supertest');
const express = require('express');
const healthRoutes = require('../../routes/health');

describe('Health Route - Integration Tests', () => {
  let app;

  beforeAll(() => {
    app = express();
    app.use(express.json());
    app.use('/', healthRoutes);
  });

  describe('GET /health', () => {
    it('should return 200 OK', async () => {
      const response = await request(app).get('/health');

      expect(response.status).toBe(200);
    });

    it('should return JSON content type', async () => {
      const response = await request(app).get('/health');

      expect(response.headers['content-type']).toMatch(/json/);
    });

    it('should return health status object with required fields', async () => {
      const response = await request(app).get('/health');

      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('uptime');
    });

    it('should return valid ISO 8601 timestamp', async () => {
      const response = await request(app).get('/health');

      const timestamp = response.body.timestamp;
      const date = new Date(timestamp);

      expect(date.toISOString()).toBe(timestamp);
      expect(date.getTime()).toBeLessThanOrEqual(Date.now());
    });

    it('should return numeric uptime value', async () => {
      const response = await request(app).get('/health');

      expect(typeof response.body.uptime).toBe('number');
      expect(response.body.uptime).toBeGreaterThan(0);
    });

    it('should not require authentication', async () => {
      // Test without any authorization headers
      const response = await request(app)
        .get('/health')
        .set('Authorization', ''); // Explicitly no auth

      expect(response.status).toBe(200);
    });

    it('should respond quickly (under 100ms)', async () => {
      const startTime = Date.now();
      await request(app).get('/health');
      const endTime = Date.now();

      const responseTime = endTime - startTime;
      expect(responseTime).toBeLessThan(100);
    });

    it('should handle multiple concurrent requests', async () => {
      const requests = Array(10)
        .fill()
        .map(() => request(app).get('/health'));

      const responses = await Promise.all(requests);

      responses.forEach(response => {
        expect(response.status).toBe(200);
        expect(response.body.status).toBe('OK');
      });
    });
  });
});
