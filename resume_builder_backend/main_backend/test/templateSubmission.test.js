
const request = require('supertest');
const app = require('../src/app');

describe('Template Submission Routes', () => {
  it('should return 401 for unauthorized access to template submission routes', (done) => {
    request(app)
      .post('/api/template-submission/submit')
      .expect(401, done);
  });
});
