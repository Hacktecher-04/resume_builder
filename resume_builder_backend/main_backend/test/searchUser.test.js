
const request = require('supertest');
const app = require('../src/app');

describe('Search User Routes', () => {
  it('should return 401 for unauthorized access to search user routes', (done) => {
    request(app)
      .get('/api/search/test')
      .expect(401, done);
  });
});
