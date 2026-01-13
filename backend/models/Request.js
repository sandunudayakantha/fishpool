const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
    requester: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        enum: ['species', 'variety'],
        required: true
    },
    name: {
        type: String,
        required: true
    },
    parentSpecies: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'FishSpecies',
        // Required only if type is 'variety'
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'declined'],
        default: 'pending'
    },
    adminComment: {
        type: String
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Request', requestSchema);
