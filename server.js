/* eslint-env node */
import { config } from 'dotenv';
config(); // load .env first
import { jobRepository } from './src/repositories/index.js'
import app from './src/app.js';

export const createJob = async (data) => {
  return await jobRepository.createJob(data);
};

const PORT = process.env.PORT || 8000;

async function init() {
  try {
    if (process.env.DB_TYPE === 'postgres') {
      // Dynamic import of the sequelize instance and models so we only
      // load postgres-related code when DB_TYPE=postgres.
      const { default: sequelize } = await import('./src/config/sequelize.js');
      // Import all Postgres models so they register with sequelize
      // (add additional model imports here as you create them)
      await import('./src/models/postgres/job.model.js');
      // Sync DB (creates tables if missing). Use force: false in dev by default.
      await sequelize.sync({ force: false });
      console.log('PostgreSQL DB synced');
    } else {
      // Mongo path
      const { connectMongo } = await import('./src/config/db.mongo.js');
      await connectMongo();
      console.log('MongoDB connected');
    }




    // Start server only after DB is initialized
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('DB initialization error:', err);
    process.exit(1); // exit so process manager (or you) knows something failed
  }
}

// run
init();
