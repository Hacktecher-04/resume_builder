const request = require('supertest');
const app = require('../src/app');

describe('Admin Routes', () => {
  it('should return 401 for unauthorized access to admin routes', (done) => {
    request(app)
      .get('/api/admin/users')
      .expect(401, done);
  });
});
