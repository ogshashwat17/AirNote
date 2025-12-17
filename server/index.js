require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Filter = require('bad-words');

const app = express();
const PORT = process.env.PORT || 5000;
const filter = new Filter();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory fallback
let memoryMessages = [];
let isMongoConnected = false;

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/airnote', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000 // Timeout fast if no DB
})
  .then(() => {
    console.log('MongoDB Connected');
    isMongoConnected = true;
  })
  .catch(err => {
    console.log('MongoDB Connection Failed. Switching to In-Memory mode.');
    console.log('Messages will be lost on server restart.');
    isMongoConnected = false;
  });

// Models
const Message = require('./models/Message'); // We still need this if connected

// Routes defined inline for easier fallback logic
app.get('/api/messages', async (req, res) => {
  try {
    if (isMongoConnected) {
      try {
        const messages = await Message.find({ isFlagged: false }).sort({ timestamp: -1 }).limit(100);
        return res.json(messages);
      } catch (dbErr) {
        console.error("MongoDB Find Failed:", dbErr);
        isMongoConnected = false; // Switch to memory mode
        return res.json(memoryMessages.slice().reverse());
      }
    } else {
      // Return in-memory messages
      return res.json(memoryMessages.slice().reverse());
    }
  } catch (err) {
    console.error("GET Route Critical Error:", err);
    res.status(500).json({ message: err.toString() });
  }
});

app.post('/api/messages', async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Content is required' });
    }

    // Spam/Toxicity Check
    try {
      if (filter.isProfane(content)) {
        return res.status(400).json({
          message: 'Message contains inappropriate language.',
          error: 'toxic'
        });
      }
    } catch (err) {
      console.error("Filter Error:", err);
      // Continue if filter fails? Or block? Better to block safely or log.
    }

    if (content.length < 2) {
      return res.status(400).json({ message: 'Message too short.' });
    }

    const newMessageObj = {
      content,
      timestamp: new Date(),
      isFlagged: false,
      _id: Date.now().toString() // Mock ID
    };

    if (isMongoConnected) {
      const message = new Message({ content });
      const savedMessage = await message.save();
      return res.status(201).json(savedMessage);
    } else {
      // Save to memory
      memoryMessages.push(newMessageObj);
      return res.status(201).json(newMessageObj);
    }
  } catch (err) {
    console.error("SERVER ERROR IN POST /api/messages:", err);
    res.status(500).json({ message: "Internal Server Error", error: err.toString() });
  }
});

app.get('/', (req, res) => {
  res.send('AirNote API is running (Mode: ' + (isMongoConnected ? 'MongoDB' : 'Memory') + ')');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
