
const request = require('supertest');
const app = require('../src/app');

describe('Resume Templates Routes', () => {
  it('should return 200 for getting resume templates', (done) => {
    request(app)
      .get('/api/resume-templates/templates')
      .expect(200, done);
  });
});
