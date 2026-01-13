const FishSpecies = require('../models/FishSpecies');
const FishVariety = require('../models/FishVariety');

// @desc    Get all species
// @route   GET /api/species
// @access  Public
const getSpecies = async (req, res) => {
    try {
        const species = await FishSpecies.find({});
        res.json(species);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a species
// @route   POST /api/species
// @access  Private/Admin
const createSpecies = async (req, res) => {
    const { name, description, image } = req.body;
    try {
        const species = new FishSpecies({
            name,
            description,
            image
        });
        const createdSpecies = await species.save();
        res.status(201).json(createdSpecies);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get varieties by species ID
// @route   GET /api/species/:id/varieties
// @access  Public
const getVarietiesBySpecies = async (req, res) => {
    try {
        const varieties = await FishVariety.find({ species: req.params.id });
        res.json(varieties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a variety
// @route   POST /api/varieties
// @access  Private/Admin
const createVariety = async (req, res) => {
    const { speciesId, name, description, image } = req.body;
    try {
        const variety = new FishVariety({
            species: speciesId,
            name,
            description,
            image
        });
        const createdVariety = await variety.save();
        res.status(201).json(createdVariety);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getSpecies,
    createSpecies,
    getVarietiesBySpecies,
    createVariety
};
