import express from 'express';
import Subscription from '../models/Subscription.js';
import FitnessPlan from '../models/FitnessPlan.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Subscribe to a plan (after payment)
router.post('/:planId', async (req, res) => {
  try {
    const plan = await FitnessPlan.findById(req.params.planId);

    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    // Check if already subscribed
    const existingSubscription = await Subscription.findOne({
      user: req.user._id,
      plan: req.params.planId
    });

    if (existingSubscription && existingSubscription.status === 'active') {
      return res.status(400).json({ message: 'Already subscribed to this plan' });
    }

    // Create subscription (payment already processed)
    const transactionId = 'TXN' + Date.now().toString().slice(-8) + Math.random().toString(36).substring(2, 6).toUpperCase();
    
    const subscription = new Subscription({
      user: req.user._id,
      plan: req.params.planId,
      status: 'active',
      paymentMethod: req.body.paymentMethod || 'card',
      paymentDetails: {
        cardType: req.body.cardType,
        last4: req.body.last4
      },
      transactionId
    });

    await subscription.save();

    // Add user to plan's subscribers list
    if (!plan.subscribers.includes(req.user._id)) {
      plan.subscribers.push(req.user._id);
      await plan.save();
    }

    await subscription.populate('plan', 'title price duration');
    await subscription.populate('user', 'name email');

    res.status(201).json({
      message: 'Subscription successful',
      subscription
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Already subscribed to this plan' });
    }
    res.status(500).json({ message: error.message });
  }
});

// Get user's subscriptions
router.get('/', async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user._id, status: 'active' })
      .populate('plan', 'title description price duration durationUnit trainer')
      .populate('plan.trainer', 'name email')
      .sort({ purchaseDate: -1 });

    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Check if user is subscribed to a plan
router.get('/check/:planId', async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      user: req.user._id,
      plan: req.params.planId,
      status: 'active'
    });

    res.json({ isSubscribed: !!subscription });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

