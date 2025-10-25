// src/routes/applicationRoutes.js
import express from 'express';
import {
  applyToJob,
  getMyApplications,
  getAllApplications,
  getApplicationById,
  deleteApplication,
} from '../controllers/applicationController.js';
import { authenticate, authorize } from '../middlewares/authMiddleware.js';
import { upload } from '../middlewares/uploadMiddleware.js';

const router = express.Router();

router.post('/', authenticate, upload.single('resume'), applyToJob);
router.get('/me', authenticate, getMyApplications);

// IMPORTANT: put static /all route BEFORE /:id
router.get('/all', authenticate, authorize('admin'), getAllApplications);

// now dynamic id route (after /all)
router.get('/:id', authenticate, getApplicationById);
router.delete('/:id', authenticate, authorize('admin'), deleteApplication);

export default router;
