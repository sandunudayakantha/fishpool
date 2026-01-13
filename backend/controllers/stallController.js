const Stall = require('../models/Stall');
const User = require('../models/User');
const Listing = require('../models/Listing');

// @desc    Get current user's stall
// @route   GET /api/stalls/me
// @access  Private/Seller
const getMyStall = async (req, res) => {
    try {
        const stall = await Stall.findOne({ owner: req.user._id });
        if (!stall) {
            return res.status(404).json({ message: 'Stall not found' });
        }
        res.json(stall);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new stall
// @route   POST /api/stalls
// @access  Private/Seller
const createStall = async (req, res) => {
    const { name, description, location, images } = req.body;

    try {
        const stallExists = await Stall.findOne({ owner: req.user._id });

        if (stallExists) {
            return res.status(400).json({ message: 'User already has a stall' });
        }

        const stall = await Stall.create({
            owner: req.user._id,
            name,
            description,
            location,
            images
        });

        res.status(201).json(stall);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update stall
// @route   PUT /api/stalls/me
// @access  Private/Seller
const updateStall = async (req, res) => {
    try {
        const stall = await Stall.findOne({ owner: req.user._id });

        if (!stall) {
            return res.status(404).json({ message: 'Stall not found' });
        }

        stall.name = req.body.name || stall.name;
        stall.description = req.body.description || stall.description;
        stall.location = req.body.location || stall.location;
        stall.images = req.body.images || stall.images;

        const updatedStall = await stall.save();
        res.json(updatedStall);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all stalls (for discovery)
// @route   GET /api/stalls
// @access  Public
const getAllStalls = async (req, res) => {
    try {
        const stalls = await Stall.find({});
        res.json(stalls);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// @desc    Get stall by ID (Public Profile)
// @route   GET /api/stalls/:id
// @access  Public
const getStallById = async (req, res) => {
    try {
        const stall = await Stall.findById(req.params.id).populate('owner', 'name contact');
        if (!stall) return res.status(404).json({ message: 'Stall not found' });
        res.json(stall);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// @desc    Delete stall
// @route   DELETE /api/stalls/me
// @access  Private/Seller
const deleteStall = async (req, res) => {
    try {
        const stall = await Stall.findOne({ owner: req.user._id });

        if (!stall) {
            return res.status(404).json({ message: 'Stall not found' });
        }

        // Delete all listings associated with this stall
        await Listing.deleteMany({ stall: stall._id });

        // Delete the stall
        await stall.deleteOne();

        res.json({ message: 'Stall and all listings removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getMyStall,
    createStall,
    updateStall,
    deleteStall,
    getAllStalls,
    getStallById
};
