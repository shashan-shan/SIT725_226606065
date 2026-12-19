const expect = require('chai').expect;
const request = require('supertest');
const app = require('../app');

describe('Books REST API', function () {

  it('GET /api/books returns all 5 books', async function () {
    const res = await request(app).get('/api/books');

    expect(res.status).to.equal(200);
    expect(res.body.data).to.be.an('array');
    expect(res.body.data.length).to.equal(5);
  });

  it('GET /api/books/b1 returns the correct book', async function () {
    const res = await request(app).get('/api/books/b1');

    expect(res.status).to.equal(200);
    expect(res.body.data.title).to.equal('The Three-Body Problem');
  });

  it('GET /api/books/b99 returns 404 for a book that does not exist', async function () {
    const res = await request(app).get('/api/books/b99');

    expect(res.status).to.equal(404);
    expect(res.body.data).to.equal(null);
  });

  it('GET /api/books/b1/age returns the age of the book', async function () {
    const res = await request(app).get('/api/books/b1/age');
    const expectedAge = new Date().getFullYear() - 2008;

    expect(res.status).to.equal(200);
    expect(res.body.data.age).to.equal(expectedAge);
  });

  it('GET /api/books/b99/age returns 404 for a missing book', async function () {
    const res = await request(app).get('/api/books/b99/age');

    expect(res.status).to.equal(404);
  });

  it('GET /api/unknown returns 404 for an unknown route (edge case)', async function () {
    const res = await request(app).get('/api/unknown');

    expect(res.status).to.equal(404);
    expect(res.body.message).to.equal('Not found');
  });
});
