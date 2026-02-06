import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

import { connectDatabase } from '../src/config/db.js';
import Product from '../src/models/Product.js';
import User from '../src/models/User.js';

dotenv.config();

const seed = async () => {
  await connectDatabase(process.env.MONGODB_URI);

  await Product.deleteMany({});
  await User.deleteMany({});

  const adminPassword = await bcrypt.hash('Admin123!', 10);
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    passwordHash: adminPassword,
    role: 'admin'
  });

  await Product.insertMany([
    {
      name: 'Minimal Tote',
      description: 'Lightweight daily tote with premium stitching.',
      price: 58,
      category: 'Bags',
      inventory: 20,
      imageUrl: '/uploads/sample-tote.jpg',
      tags: ['new']
    },
    {
      name: 'Studio Sneaker',
      description: 'Comfort-first sneakers built for all-day wear.',
      price: 120,
      category: 'Shoes',
      inventory: 14,
      imageUrl: '/uploads/sample-sneaker.jpg',
      tags: ['featured']
    }
  ]);

  console.log(`Seed complete. Admin login: ${admin.email}`);
  process.exit(0);
};

seed();
