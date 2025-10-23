import express from 'express';
import { createJob, getAllJobById, getJobs, updateJob, deleteJob } from '../controllers/jobController.js';
import { authenticate, authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();

// ✅ Routes
router.get('/', getJobs);
router.get('/:id', getAllJobById);
router.post('/', authenticate, authorize('employer', 'admin'), createJob);
router.put('/:id', authenticate, authorize('employer', 'admin'), updateJob);
router.delete('/:id', authenticate, authorize('employer', 'admin'), deleteJob);

export default router;
