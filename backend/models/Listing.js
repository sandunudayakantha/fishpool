const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
    stall: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Stall',
        required: true
    },
    species: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'FishSpecies',
        required: true
    },
    variety: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'FishVariety',
        required: true
    },
    quantity: { type: Number, required: true, min: 0 },
    price: {
        wholesale: { type: Number },
        retail: { type: Number, required: true }
    },
    size: String,
    age: String,
    gender: {
        type: String,
        enum: ['male', 'female', 'mixed'],
        default: 'mixed'
    },
    breedingStatus: {
        type: String,
        enum: ['not_paired', 'paired_out', 'confirmed_pair'],
        default: 'not_paired'
    },
    feedingDetails: {
        foodType: String,
        frequency: String
    },
    images: [String],
    video: String,
    status: {
        type: String,
        enum: ['available', 'sold', 'out_of_stock'],
        default: 'available'
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Listing', listingSchema);
