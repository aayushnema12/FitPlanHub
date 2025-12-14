import express from 'express';
import Progress from '../models/Progress.js';
import Subscription from '../models/Subscription.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Get user's progress for a plan
router.get('/plan/:planId', async (req, res) => {
  try {
    // Check if user is subscribed
    const subscription = await Subscription.findOne({
      user: req.user._id,
      plan: req.params.planId,
      status: 'active'
    });

    if (!subscription) {
      return res.status(403).json({ message: 'Not subscribed to this plan' });
    }

    const progress = await Progress.find({
      user: req.user._id,
      plan: req.params.planId
    }).sort({ workoutDate: -1 });

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add progress entry
router.post('/plan/:planId', async (req, res) => {
  try {
    // Check if user is subscribed
    const subscription = await Subscription.findOne({
      user: req.user._id,
      plan: req.params.planId,
      status: 'active'
    });

    if (!subscription) {
      return res.status(403).json({ message: 'Not subscribed to this plan' });
    }

    const { workoutDate, completed, notes, exercises } = req.body;

    const progress = new Progress({
      user: req.user._id,
      plan: req.params.planId,
      workoutDate: workoutDate || new Date(),
      completed: completed || false,
      notes: notes || '',
      exercises: exercises || []
    });

    await progress.save();
    res.status(201).json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update progress entry
router.put('/:id', async (req, res) => {
  try {
    const progress = await Progress.findById(req.params.id);

    if (!progress) {
      return res.status(404).json({ message: 'Progress entry not found' });
    }

    if (progress.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { workoutDate, completed, notes, exercises } = req.body;

    if (workoutDate) progress.workoutDate = workoutDate;
    if (completed !== undefined) progress.completed = completed;
    if (notes !== undefined) progress.notes = notes;
    if (exercises) progress.exercises = exercises;

    await progress.save();
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's all progress
router.get('/', async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user._id })
      .populate('plan', 'title')
      .sort({ workoutDate: -1 });

    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

