import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Get all trainers (Public)
router.get('/', async (req, res) => {
    try {
        const trainers = await User.find({ role: 'trainer' })
            .select('name email role _id bio') // Select only necessary fields
            .limit(50); // Safety limit

        res.json(trainers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
