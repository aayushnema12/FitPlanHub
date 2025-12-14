import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema({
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
  workoutDate: {
    type: Date,
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  notes: {
    type: String,
    default: ''
  },
  exercises: [{
    name: String,
    sets: Number,
    reps: Number,
    weight: Number,
    completed: Boolean
  }]
}, {
  timestamps: true
});

export default mongoose.model('Progress', progressSchema);

