import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  plan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FitnessPlan',
    required: true
  },
  purchaseDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['active', 'expired', 'cancelled'],
    default: 'active'
  },
  paymentMethod: {
    type: String,
    default: 'card'
  },
  paymentDetails: {
    cardType: String,
    last4: String
  },
  transactionId: {
    type: String
  }
}, {
  timestamps: true
});

// Prevent duplicate subscriptions
subscriptionSchema.index({ user: 1, plan: 1 }, { unique: true });

export default mongoose.model('Subscription', subscriptionSchema);

