import app from '../app.js';
import connectToDatabase from '../database/mongodb.js';

let databaseConnection;

export default async function handler(req, res) {
  databaseConnection ??= connectToDatabase();

  try {
    await databaseConnection;
  } catch (error) {
    databaseConnection = undefined;
    console.error('Database connection failed:', error);
    return res.status(503).json({
      success: false,
      message: 'Database connection failed',
    });
  }

  return app(req, res);
}
