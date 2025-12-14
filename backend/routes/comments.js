import express from 'express';
import Comment from '../models/Comment.js';
import FitnessPlan from '../models/FitnessPlan.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get comments for a plan
router.get('/plan/:planId', async (req, res) => {
  try {
    const comments = await Comment.find({ plan: req.params.planId })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add comment (requires authentication and subscription)
router.post('/plan/:planId', authenticate, async (req, res) => {
  try {
    const { content, rating } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Comment content is required' });
    }

    const comment = new Comment({
      plan: req.params.planId,
      user: req.user._id,
      content,
      rating: rating || 5
    });

    await comment.save();
    await comment.populate('user', 'name email');

    // Update plan rating
    const plan = await FitnessPlan.findById(req.params.planId);
    const allComments = await Comment.find({ plan: req.params.planId });
    const avgRating = allComments.reduce((sum, c) => sum + c.rating, 0) / allComments.length;
    
    plan.averageRating = Math.round(avgRating * 10) / 10;
    plan.totalRatings = allComments.length;
    await plan.save();

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete comment (only by comment owner)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Comment.findByIdAndDelete(req.params.id);

    // Update plan rating
    const plan = await FitnessPlan.findById(comment.plan);
    const allComments = await Comment.find({ plan: comment.plan });
    
    if (allComments.length > 0) {
      const avgRating = allComments.reduce((sum, c) => sum + c.rating, 0) / allComments.length;
      plan.averageRating = Math.round(avgRating * 10) / 10;
      plan.totalRatings = allComments.length;
    } else {
      plan.averageRating = 0;
      plan.totalRatings = 0;
    }
    await plan.save();

    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

