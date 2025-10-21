import express from 'express';
import jobRoutes from './jobRoutes.js';
const router = express.Router();


// Health check route
router.get('/health', (req, res) => {
  res.json({ ok: true, message: 'API is working!' });
});

// Example placeholder for jobs route

router.use('/jobs', jobRoutes);

export default router;
