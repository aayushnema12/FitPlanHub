import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import FitnessPlan from '../models/FitnessPlan.js';

dotenv.config();

const trainers = [
  {
    name: 'Vikram Singh',
    email: 'vikram.singh@fitplanhub.com',
    password: 'password123',
    role: 'trainer',
    isTrainer: true,
    bio: 'Former army officer turned fitness coach. Specialist in functional training and discipline-based workouts.',
    plans: [
      {
        title: "Commando Fitness Bootcamp",
        description: "30-day intensive military-style training to build raw strength and endurance. No equipment needed, just grit.",
        price: 999,
        duration: 30,
        durationUnit: "days",
        exercises: [
          { day: 1, name: "Burpees", sets: 4, reps: 20, rest: "30 sec", notes: "Go all out" },
          { day: 1, name: "Push-ups", sets: 5, reps: 25, rest: "45 sec", notes: "Chest to floor" },
          { day: 1, name: "Air Squats", sets: 5, reps: 30, rest: "45 sec", notes: "Full depth" }
        ],
        schedule: [
          { day: 1, workoutType: "Endurance", duration: "45 min", exercises: ["Burpees", "Push-ups", "Run 5km"] },
          { day: 2, workoutType: "Strength", duration: "40 min", exercises: ["Pull-ups", "Dips", "Lunges"] },
          { day: 3, workoutType: "Active Recovery", duration: "30 min", exercises: ["Stretch", "Light Jog"] }
        ]
      },
      {
        title: "Iron Core Strength",
        description: "Build a bulletproof core with this 4-week program. Essential for posture, back health, and overall power.",
        price: 499,
        duration: 4,
        durationUnit: "weeks",
        exercises: [
          { day: 1, name: "Plank Hold", sets: 3, reps: 1, rest: "1 min", notes: "Hold for max time, aim 2 min" },
          { day: 1, name: "Russian Twists", sets: 3, reps: 20, rest: "1 min", notes: "With or without weight" },
          { day: 1, name: "Leg Raises", sets: 3, reps: 15, rest: "1 min", notes: "Control the descent" }
        ],
        schedule: [
          { day: 1, workoutType: "Abs Blast", duration: "20 min", exercises: ["Plank", "Crunches", "Leg Raises"] },
          { day: 2, workoutType: "Obliques", duration: "20 min", exercises: ["Side Plank", "Russian Twists"] }
        ]
      }
    ]
  },
  {
    name: 'Priya Sharma',
    email: 'priya.sharma@fitplanhub.com',
    password: 'password123',
    role: 'trainer',
    isTrainer: true,
    bio: 'Certified Yoga instructor and nutritionist. Focusing on holistic wellness and flexibility.',
    plans: [
      {
        title: "Morning Yoga for Beginners",
        description: "Start your day with energy and calm. 21 days of progressive yoga flows suitable for complete beginners.",
        price: 799,
        duration: 21,
        durationUnit: "days",
        exercises: [
          { day: 1, name: "Surya Namaskar", sets: 3, reps: 1, rest: "1 min", notes: "Flow with breath" },
          { day: 1, name: "Tree Pose", sets: 2, reps: 1, rest: "30 sec", notes: "Focus on balance point" },
          { day: 1, name: "Child's Pose", sets: 1, reps: 1, rest: "1 min", notes: "Rest and breathe" }
        ],
        schedule: [
          { day: 1, workoutType: "Foundation Flow", duration: "30 min", exercises: ["Sun Salutation A", "Warrior I"] },
          { day: 2, workoutType: "Balance & Stretch", duration: "30 min", exercises: ["Tree Pose", "Triangle Pose"] }
        ]
      },
      {
        title: "Stress Relief & Meditation",
        description: "Combine gentle movement with guided meditation to reduce anxiety and improve sleep quality.",
        price: 599,
        duration: 2,
        durationUnit: "weeks",
        exercises: [
          { day: 1, name: "Deep Breathing", sets: 1, reps: 10, rest: "0 min", notes: "4-7-8 technique" },
          { day: 1, name: "Gentle Neck Rolls", sets: 1, reps: 10, rest: "0 min", notes: "Slow movement" }
        ],
        schedule: [
          { day: 1, workoutType: "Evening Unwind", duration: "20 min", exercises: ["Stretching", "Breathing"] },
          { day: 2, workoutType: "Sleep Prep", duration: "15 min", exercises: ["Meditation", "Body Scan"] }
        ]
      }
    ]
  },
  {
    name: 'Rahul Khanna',
    email: 'rahul.khanna@fitplanhub.com',
    password: 'password123',
    role: 'trainer',
    isTrainer: true,
    bio: 'Bodybuilding champion and hypertrophy specialist. Helping you build size and aesthetics.',
    plans: [
      {
        title: "Mass Monster 12-Week",
        description: "Old school bodybuilding split for maximum hypertrophy. High volume, high intensity.",
        price: 1999,
        duration: 12,
        durationUnit: "weeks",
        exercises: [
          { day: 1, name: "Bench Press", sets: 4, reps: 8, rest: "2 min", notes: "Focus on contraction" },
          { day: 1, name: "Incline Dumbbell Press", sets: 3, reps: 10, rest: "2 min", notes: "Upper chest focus" },
          { day: 1, name: "Cable Flyes", sets: 3, reps: 12, rest: "1 min", notes: "Squeeze at peak" }
        ],
        schedule: [
          { day: 1, workoutType: "Chest & Triceps", duration: "75 min", exercises: ["Bench", "Flyes", "Pushdowns"] },
          { day: 2, workoutType: "Back & Biceps", duration: "75 min", exercises: ["Rows", "Pull-ups", "Curls"] },
          { day: 3, workoutType: "Legs", duration: "90 min", exercises: ["Squats", "Leg Press", "Extensions"] }
        ]
      },
      {
        title: "Aesthetics Cut",
        description: "Get shredded for summer. Combination of weight training and cardio to burn fat while keeping muscle.",
        price: 1499,
        duration: 8,
        durationUnit: "weeks",
        exercises: [
          { day: 1, name: "Deadlifts", sets: 3, reps: 6, rest: "3 min", notes: "Heavy compound" },
          { day: 1, name: "HIIT Sprints", sets: 10, reps: 1, rest: "1 min", notes: "30s on, 30s off" }
        ],
        schedule: [
          { day: 1, workoutType: "Full Body Heavy", duration: "60 min", exercises: ["Squat", "Bench", "Deadlift"] },
          { day: 2, workoutType: "Cardio & Abs", duration: "45 min", exercises: ["HIIT", "Planks"] }
        ]
      }
    ]
  },
  {
    name: 'Anjali Desai',
    email: 'anjali.desai@fitplanhub.com',
    password: 'password123',
    role: 'trainer',
    isTrainer: true,
    bio: 'Zumba instructor and dance fitness expert. Making fitness fun and energetic!',
    plans: [
      {
        title: "Dance Fitness Party",
        description: "Burn calories without realizing it! Fun dance routines to popular Bollywood and international hits.",
        price: 699,
        duration: 4,
        durationUnit: "weeks",
        exercises: [
          { day: 1, name: "Salsa Step", sets: 1, reps: 1, rest: "0", notes: "Basic rhythm" },
          { day: 1, name: "Bollywood Thumka", sets: 1, reps: 1, rest: "0", notes: "Hip movement" }
        ],
        schedule: [
          { day: 1, workoutType: "Cardio Dance", duration: "45 min", exercises: ["Warmup", "High Intensity Tracks", "Cooldown"] }
        ]
      }
    ]
  },
  {
    name: 'Arjun Nair',
    email: 'arjun.nair@fitplanhub.com',
    password: 'password123',
    role: 'trainer',
    isTrainer: true,
    bio: 'Calisthenics athlete. Master your bodyweight and gravity.',
    plans: [
      {
        title: "Calisthenics Mastery Level 1",
        description: "Learn the basics of bodyweight mastery. Progress towards skills like muscle-ups and handstands.",
        price: 1299,
        duration: 6,
        durationUnit: "weeks",
        exercises: [
          { day: 1, name: "Dead Hang", sets: 3, reps: 1, rest: "2 min", notes: "Grip strength" },
          { day: 1, name: "Scapula Pulls", sets: 3, reps: 10, rest: "1 min", notes: "Shoulder health" },
          { day: 1, name: "Pike Pushups", sets: 3, reps: 8, rest: "2 min", notes: "Shoulder strength" }
        ],
        schedule: [
          { day: 1, workoutType: "Pull Strength", duration: "60 min", exercises: ["Pull-ups", "Rows"] },
          { day: 2, workoutType: "Push Strength", duration: "60 min", exercises: ["Push-ups", "Dips"] }
        ]
      }
    ]
  }
];

const seedDemoPlans = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fitplanhub');
    console.log('Connected to MongoDB');

    // Clear existing demo data
    // Note: In a real app we might want to be more careful, but for this demo refresh we'll clean up
    for (const trainerData of trainers) {
      const existingTrainer = await User.findOne({ email: trainerData.email });
      if (existingTrainer) {
        await FitnessPlan.deleteMany({ trainer: existingTrainer._id });
        await User.findByIdAndDelete(existingTrainer._id);
      }
    }
    console.log('Cleared existing demo trainers and their plans');

    // Create new demo trainers and plans
    for (const trainerData of trainers) {
      const { plans, ...userData } = trainerData;

      const trainer = new User(userData);
      await trainer.save();
      console.log(`Created trainer: ${trainer.name}`);

      for (const planData of plans) {
        const plan = new FitnessPlan({
          ...planData,
          trainer: trainer._id
        });
        await plan.save();
        console.log(`  -> Created plan: ${plan.title}`);
      }
    }

    console.log('✅ Demo plans seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding demo plans:', error);
    process.exit(1);
  }
};

seedDemoPlans();


