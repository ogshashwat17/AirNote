const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const Filter = require('bad-words');
const filter = new Filter();

// Custom spam/toxicity words if needed
// filter.addWords('some', 'bad', 'word');

// GET all messages (that are not flagged)
router.get('/', async (req, res) => {
    try {
        // Return random sample or latest? User asked for "randomly the message to be displayed".
        // We'll return the latest 50 for now, client can randomize.
        const messages = await Message.find({ isFlagged: false }).sort({ timestamp: -1 }).limit(100);
        res.json(messages);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new message
router.post('/', async (req, res) => {
    const { content } = req.body;

    if (!content) {
        return res.status(400).json({ message: 'Content is required' });
    }

    // Spam/Toxicity Check
    if (filter.isProfane(content)) {
        return res.status(400).json({
            message: 'Message contains inappropriate language.',
            error: 'toxic'
        });
    }

    // Basic "spam" check (length or repetition - kept simple for now)
    if (content.length < 2) {
        return res.status(400).json({ message: 'Message too short.' });
    }

    const message = new Message({
        content
    });

    try {
        const newMessage = await message.save();
        res.status(201).json(newMessage);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
