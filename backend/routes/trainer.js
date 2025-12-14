import express from 'express';
import FitnessPlan from '../models/FitnessPlan.js';
import { authenticate, requireTrainer } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication and trainer role
router.use(authenticate);
router.use(requireTrainer);

// Create a fitness plan
router.post('/plans', async (req, res) => {
  try {
    const { title, description, price, duration, durationUnit } = req.body;

    if (!title || !description || !price || !duration) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const plan = new FitnessPlan({
      title,
      description,
      price: parseFloat(price),
      duration: parseInt(duration),
      durationUnit: durationUnit || 'days',
      trainer: req.user._id
    });

    await plan.save();
    await plan.populate('trainer', 'name email');

    res.status(201).json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get trainer's own plans
router.get('/plans', async (req, res) => {
  try {
    const plans = await FitnessPlan.find({ trainer: req.user._id })
      .sort({ createdAt: -1 });

    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update a plan
router.put('/plans/:id', async (req, res) => {
  try {
    const plan = await FitnessPlan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    if (plan.trainer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this plan' });
    }

    const { title, description, price, duration, durationUnit } = req.body;

    if (title) plan.title = title;
    if (description) plan.description = description;
    if (price) plan.price = parseFloat(price);
    if (duration) plan.duration = parseInt(duration);
    if (durationUnit) plan.durationUnit = durationUnit;

    await plan.save();
    await plan.populate('trainer', 'name email');

    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete a plan
router.delete('/plans/:id', async (req, res) => {
  try {
    const plan = await FitnessPlan.findById(req.params.id);

    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    if (plan.trainer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this plan' });
    }

    await FitnessPlan.findByIdAndDelete(req.params.id);

    res.json({ message: 'Plan deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

