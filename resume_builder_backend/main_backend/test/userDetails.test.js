
const request = require('supertest');
const app = require('../src/app');

describe('User Details Routes', () => {
  it('should return 401 for unauthorized access to user details routes', (done) => {
    request(app)
      .get('/api/user/userdetails/data')
      .expect(401, done);
  });
});
