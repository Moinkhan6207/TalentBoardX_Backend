import express from 'express';
import { createJob, deleteJob } from '../controllers/jobController.js';
import { authenticate, authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();

// ✅ Only employer or admin can create job
router.post('/', authenticate, authorize('employer', 'admin'), createJob);

// ✅ Only admin can delete job
router.delete('/:id', authenticate, authorize('admin'), deleteJob);

export default router;
