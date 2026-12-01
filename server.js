import app from './app.js';
import { PORT } from './config/env.js';
import connectToDatabase from './database/mongodb.js';

const port = PORT || 3000;

try {
  await connectToDatabase();
  app.listen(port, '0.0.0.0', () => {
    console.log(`Subscription Tracker API is running on http://localhost:${port}`);
  });
} catch (error) {
  console.error('Server startup failed:', error);
  process.exit(1);
}
