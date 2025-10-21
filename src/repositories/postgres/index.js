// src/models/postgres/index.js
import dotenv from "dotenv";
dotenv.config();

import { Sequelize } from "sequelize";
import UserModel from "./user.model.js";
import JobModel from "./job.model.js";

const sequelize = new Sequelize(process.env.POSTGRES_URI, {
  dialect: "postgres",
  logging: false,
});

// Initialize models (pass sequelize instance)
const User = UserModel(sequelize);
const Job = JobModel(sequelize);

// If you need associations, add here (e.g., User.hasMany(Job) ...)

// Export
export { sequelize, User, Job };
export default sequelize;
