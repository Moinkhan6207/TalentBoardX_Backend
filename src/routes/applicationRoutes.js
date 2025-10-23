import express from 'express';
import { applyToJob, getMyApplications, getApplicationById, getAllApplications } from '../controllers/applicationController.js';
import { authenticate,authorize } from '../middlewares/authMiddleware.js';
import { upload } from '../middlewares/uploadMiddleware.js';
// import {  authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', authenticate, upload.single('resume'), applyToJob);
router.get('/me', authenticate, getMyApplications);
router.get('/:id', authenticate, getApplicationById);
router.get('/all', authenticate, authorize('admin'), getAllApplications);
export default router;
