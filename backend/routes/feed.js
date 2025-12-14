import express from 'express';
import FitnessPlan from '../models/FitnessPlan.js';
import Subscription from '../models/Subscription.js';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get personalized feed
router.get('/', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    // Get plans from followed trainers
    const plansFromFollowedTrainers = await FitnessPlan.find({
      trainer: { $in: user.following }
    })
      .populate('trainer', 'name email bio')
      .sort({ createdAt: -1 });

    // Get user's subscriptions
    const subscriptions = await Subscription.find({
      user: req.user._id,
      status: 'active'
    }).select('plan');

    const subscribedPlanIds = subscriptions.map(sub => sub.plan.toString());

    // Add subscription status to each plan
    const feedItems = plansFromFollowedTrainers.map(plan => {
      const planObj = plan.toObject();
      planObj.isSubscribed = subscribedPlanIds.includes(plan._id.toString());
      return planObj;
    });

    res.json(feedItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

