import dotenv from 'dotenv';
import app from './src/app.js';
import { testConnection } from './src/config/db.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, async () => {
  console.log(`Student Management REST API running on http://localhost:${PORT}`);
  try {
    await testConnection();
    console.log('MySQL database connection verified.');
  } catch (err) {
    console.warn('MySQL connection check failed:', err.message);
  }
});
