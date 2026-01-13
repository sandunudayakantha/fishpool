const mongoose = require('mongoose');

const stallSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    name: { type: String, required: true },
    description: String,
    location: { type: String, required: true },
    images: [String], // Array of image URLs
    featured: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Stall', stallSchema);
