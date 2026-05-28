const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');

jest.setTimeout(60000);

describe('POST /auth/register', () => {
  beforeAll(async () => {
    process.env.JWT_SECRET = 'testsecret';
    process.env.CLIENT_URL = 'http://localhost:3000';
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongoServer = await MongoMemoryServer.create();
    process.env.MONGO_URI = mongoServer.getUri();
    global.__MONGOSERVER__ = mongoServer;
    await mongoose.connect(process.env.MONGO_URI);
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await global.__MONGOSERVER__.stop();
  });

  it('registers a user', async () => {
    const res = await request(app)
      .post('/auth/register')
      .send({ name: 'Jane', email: 'jane@example.com', password: 'secret123' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.email).toBe('jane@example.com');
  });
});


