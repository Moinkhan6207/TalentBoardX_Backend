import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import routes from './routes/index.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { createJob } from './services/jobService.js';

dotenv.config();
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5000/api", // frontend ka URL
    credentials: true,
  })
);

app.use(helmet());
app.use('/api/v1', routes);
 app.use(errorHandler);
app.use(createJob);

export default app;
