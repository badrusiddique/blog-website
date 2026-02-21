const { healthCheck } = require('../../controllers/health');

describe('Health Controller - Unit Tests', () => {
  let req, res;

  beforeEach(() => {
    req = {};
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis()
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('healthCheck', () => {
    it('should return 200 OK with status, timestamp, and uptime', async () => {
      await healthCheck(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'OK',
          timestamp: expect.any(String),
          uptime: expect.any(Number)
        })
      );
    });

    it('should return valid ISO timestamp', async () => {
      await healthCheck(req, res);

      const call = res.json.mock.calls[0][0];
      const timestamp = new Date(call.timestamp);

      expect(timestamp).toBeInstanceOf(Date);
      expect(timestamp.toISOString()).toBe(call.timestamp);
    });

    it('should return positive uptime value', async () => {
      await healthCheck(req, res);

      const call = res.json.mock.calls[0][0];

      expect(call.uptime).toBeGreaterThan(0);
    });

    it('should handle errors and return 503', async () => {
      // Mock process.uptime to throw an error
      const originalUptime = process.uptime;
      process.uptime = jest.fn(() => {
        throw new Error('Uptime error');
      });

      await healthCheck(req, res);

      expect(res.status).toHaveBeenCalledWith(503);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'ERROR',
          message: expect.any(String)
        })
      );

      // Restore original uptime
      process.uptime = originalUptime;
    });
  });
});
