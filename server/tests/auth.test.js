import mongoose from 'mongoose';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';

import { buildApp } from '../src/app.js';
import { connectDatabase } from '../src/config/db.js';

let mongo;
let app;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongo.getUri();
  process.env.JWT_ACCESS_SECRET = 'test_access';
  process.env.JWT_REFRESH_SECRET = 'test_refresh';
  process.env.STRIPE_SECRET_KEY = 'sk_test_dummy';
  process.env.CORS_ORIGIN = 'http://localhost:5173';
  await connectDatabase(process.env.MONGODB_URI);
  app = buildApp();
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  await mongo.stop();
});

test('registers a new user and returns tokens', async () => {
  const response = await request(app).post('/api/auth/register').send({
    name: 'Test User',
    email: 'test@example.com',
    password: 'Password123'
  });

  expect(response.statusCode).toBe(201);
  expect(response.body.accessToken).toBeDefined();
  expect(response.body.refreshToken).toBeDefined();
});
