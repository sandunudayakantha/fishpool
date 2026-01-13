const mongoose = require('mongoose');

const fishSpeciesSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    description: String,
    image: String, // URL to image
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FishSpecies', fishSpeciesSchema);
