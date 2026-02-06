import dotenv from 'dotenv';

import { connectDatabase } from './config/db.js';
import { buildApp } from './app.js';

dotenv.config();

const start = async () => {
  const app = buildApp();
  const port = process.env.PORT || 5000;

  await connectDatabase(process.env.MONGODB_URI);

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

start();
