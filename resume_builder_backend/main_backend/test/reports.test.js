
const request = require('supertest');
const app = require('../src/app');

describe('Reports Routes', () => {
  it('should return 401 for unauthorized access to reports routes', (done) => {
    request(app)
      .get('/api/reports/reports')
      .expect(401, done);
  });
});
