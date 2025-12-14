import express from 'express';
import FitnessPlan from '../models/FitnessPlan.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get all plans (public - with preview for non-subscribers)
router.get('/', async (req, res) => {
  try {
    const plans = await FitnessPlan.find()
      .populate('trainer', 'name email')
      .sort({ createdAt: -1 });

    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single plan
router.get('/:id', async (req, res) => {
  try {
    const plan = await FitnessPlan.findById(req.params.id)
      .populate('trainer', 'name email bio');

    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get plans by trainer
router.get('/trainer/:trainerId', async (req, res) => {
  try {
    const plans = await FitnessPlan.find({ trainer: req.params.trainerId })
      .populate('trainer', 'name email')
      .sort({ createdAt: -1 });

    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

