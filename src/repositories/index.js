
import dotenv from 'dotenv';
dotenv.config();

import mongoJobRepo from './mongo/jobRepository.mongo.js';
import pgJobRepo from './postgres/jobRepository.pg.js';


import mongoUserRepo from './mongo/userRepository.mongo.js';
import pgUserRepo from './postgres/userRepository.pg.js';

 import mongoApplicationRepo from './mongo/applicationRepository.mongo.js';

// You can add more repos like applications, resumes etc.
const DB_TYPE = process.env.DB_TYPE?.trim().toLowerCase() || 'mongo';
const allowedTypes = ['mongo', 'postgres'];

// Validate DB_TYPE (safety check)
if (!allowedTypes.includes(DB_TYPE)) {
  throw new Error(
    `❌ Invalid DB_TYPE: "${DB_TYPE}". Allowed values are: ${allowedTypes.join(', ')}`
  );
}

console.log(`✅ Using Database Type: ${DB_TYPE}`);

const isPostgres = DB_TYPE === 'postgres';

// Factory pattern exports
export const applicationRepository = mongoApplicationRepo;
export const jobRepository = isPostgres ? pgJobRepo : mongoJobRepo;
export const userRepository = isPostgres ? pgUserRepo : mongoUserRepo;

// Future repositories can be added here easily
