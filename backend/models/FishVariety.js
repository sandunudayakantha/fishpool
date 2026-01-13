const mongoose = require('mongoose');

const fishVarietySchema = new mongoose.Schema({
    species: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'FishSpecies',
        required: true
    },
    name: { type: String, required: true },
    description: String,
    image: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FishVariety', fishVarietySchema);
