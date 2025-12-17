const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
        trim: true,
        maxlength: 280 // Tweet-like length
    },
    timestamp: {
        type: Date,
        default: Date.now
    },
    isFlagged: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model('Message', MessageSchema);
