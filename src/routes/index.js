import express from 'express';
import jobRoutes from './jobRoutes.js';
import authRoutes from './authRoutes.js';
const router = express.Router();


// Health check route
router.get('/health', (req, res) => {
  res.json({ ok: true, message: 'API is working!' });
});


// Example placeholder for jobs route

router.use('/jobs', jobRoutes);

router.use('/auth', authRoutes);

export default router;
