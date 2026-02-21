
const request = require('supertest');
const app = require('../src/app');

describe('User Resume Routes', () => {
  it('should return 401 for unauthorized access to user resume routes', (done) => {
    request(app)
      .get('/api/user-resume/resumes')
      .expect(401, done);
  });
});
