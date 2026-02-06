import mongoose from 'mongoose';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';

import { buildApp } from '../src/app.js';
import { connectDatabase } from '../src/config/db.js';
import Product from '../src/models/Product.js';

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

test('lists products with pagination', async () => {
  await Product.create({
    name: 'Starter Kit',
    description: 'Test product',
    price: 49.99,
    category: 'Accessories',
    inventory: 10
  });

  const response = await request(app).get('/api/products');

  expect(response.statusCode).toBe(200);
  expect(response.body.items).toHaveLength(1);
  expect(response.body.total).toBe(1);
});
