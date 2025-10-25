// src/repositories/index.js
import dotenv from 'dotenv';
dotenv.config();

const DB_TYPE = (process.env.DB_TYPE || 'mongo').trim().toLowerCase();
const allowedTypes = ['mongo', 'postgres'];

if (!allowedTypes.includes(DB_TYPE)) {
  throw new Error(
    `❌ Invalid DB_TYPE: "${DB_TYPE}". Allowed values are: ${allowedTypes.join(', ')}`
  );
}

console.log(`✅ Using Database Type: ${DB_TYPE}`);

const isPostgres = DB_TYPE === 'postgres';

// variables to hold loaded modules
let mongoJobRepo, pgJobRepo;
let mongoUserRepo, pgUserRepo;
let mongoApplicationRepo, pgApplicationRepo;

// dynamic import: only import what's needed
if (isPostgres) {
  // Try to import postgres implementations; let the error surface if they are truly missing
  const [{ default: _pgJob }, { default: _pgUser }, { default: _pgApp }] =
    await Promise.all([
      import('./postgres/jobRepository.pg.js'),
      import('./postgres/userRepository.pg.js'),
      import('./postgres/applicationRepository.pg.js'),
    ]);

  pgJobRepo = _pgJob;
  pgUserRepo = _pgUser;
  pgApplicationRepo = _pgApp;
} else {
  // import mongo implementations
  const [{ default: _mongoJob }, { default: _mongoUser }, { default: _mongoApp }] =
    await Promise.all([
      import('./mongo/jobRepository.mongo.js'),
      import('./mongo/userRepository.mongo.js'),
      import('./mongo/applicationRepository.mongo.js'),
    ]);

  mongoJobRepo = _mongoJob;
  mongoUserRepo = _mongoUser;
  mongoApplicationRepo = _mongoApp;
}

// export the factory objects
export const jobRepository = isPostgres ? pgJobRepo : mongoJobRepo;
export const userRepository = isPostgres ? pgUserRepo : mongoUserRepo;
export const applicationRepository = isPostgres ? pgApplicationRepo : mongoApplicationRepo;
