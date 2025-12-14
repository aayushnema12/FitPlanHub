import express from 'express';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Follow a trainer
router.post('/:trainerId', async (req, res) => {
  try {
    const trainerId = req.params.trainerId;

    if (trainerId === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot follow yourself' });
    }

    const trainer = await User.findById(trainerId);
    if (!trainer) {
      return res.status(404).json({ message: 'Trainer not found' });
    }

    if (trainer.role !== 'trainer') {
      return res.status(400).json({ message: 'User is not a trainer' });
    }

    const user = await User.findById(req.user._id);

    if (user.following.includes(trainerId)) {
      return res.status(400).json({ message: 'Already following this trainer' });
    }

    user.following.push(trainerId);
    trainer.followers.push(req.user._id);

    await user.save();
    await trainer.save();

    res.json({ message: 'Successfully followed trainer' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Unfollow a trainer
router.delete('/:trainerId', async (req, res) => {
  try {
    const trainerId = req.params.trainerId;

    const user = await User.findById(req.user._id);
    const trainer = await User.findById(trainerId);

    if (!trainer) {
      return res.status(404).json({ message: 'Trainer not found' });
    }

    user.following = user.following.filter(
      id => id.toString() !== trainerId
    );
    trainer.followers = trainer.followers.filter(
      id => id.toString() !== req.user._id.toString()
    );

    await user.save();
    await trainer.save();

    res.json({ message: 'Successfully unfollowed trainer' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get list of trainers user follows
router.get('/following', async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('following', 'name email bio');

    res.json(user.following);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Check if user follows a trainer
router.get('/check/:trainerId', async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const isFollowing = user.following.some(
      id => id.toString() === req.params.trainerId
    );

    res.json({ isFollowing });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get trainer profile
router.get('/trainer/:trainerId', async (req, res) => {
  try {
    const trainer = await User.findById(req.params.trainerId)
      .select('-password');

    if (!trainer || trainer.role !== 'trainer') {
      return res.status(404).json({ message: 'Trainer not found' });
    }

    const user = await User.findById(req.user._id);
    const isFollowing = user.following.some(
      id => id.toString() === req.params.trainerId
    );

    res.json({
      trainer,
      isFollowing
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

