import express from 'express';
import { createJob } from '../controllers/jobController.js';

const router = express.Router();
router.post('/', createJob);   // POST /api/v1/jobs
router.get('/', (req,res)=> res.json({ok:true, msg:'jobs root'})); // optional
export default router;
