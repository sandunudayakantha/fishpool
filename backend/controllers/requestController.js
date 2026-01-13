const Request = require('../models/Request');
const FishSpecies = require('../models/FishSpecies');
const FishVariety = require('../models/FishVariety');

// @desc    Create a new species/variety request
// @route   POST /api/requests
// @access  Private
const createRequest = async (req, res) => {
    const { type, name, parentSpecies } = req.body;

    try {
        const request = await Request.create({
            requester: req.user._id,
            type,
            name,
            parentSpecies: type === 'variety' ? parentSpecies : undefined
        });

        res.status(201).json(request);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all requests
// @route   GET /api/requests
// @access  Private/Admin
const getRequests = async (req, res) => {
    try {
        const requests = await Request.find({})
            .populate('requester', 'name email')
            .populate('parentSpecies', 'name')
            .sort({ createdAt: -1 });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Handle request (Approve/Decline)
// @route   PUT /api/requests/:id
// @access  Private/Admin
const handleRequest = async (req, res) => {
    const { status, finalName, adminComment } = req.body;
    // status: 'approved' | 'declined'

    try {
        const request = await Request.findById(req.params.id);

        if (!request) {
            return res.status(404).json({ message: 'Request not found' });
        }

        if (status === 'approved') {
            const nameToUse = finalName || request.name;

            if (request.type === 'species') {
                // Check if exists
                const existing = await FishSpecies.findOne({ name: { $regex: new RegExp(`^${nameToUse}$`, 'i') } });
                if (existing) {
                    return res.status(400).json({ message: 'Species already exists' });
                }
                await FishSpecies.create({ name: nameToUse });
            } else if (request.type === 'variety') {
                if (!request.parentSpecies) {
                    return res.status(400).json({ message: 'Parent species missing for variety' });
                }
                const existing = await FishVariety.findOne({
                    name: { $regex: new RegExp(`^${nameToUse}$`, 'i') },
                    species: request.parentSpecies
                });
                if (existing) {
                    return res.status(400).json({ message: 'Variety already exists' });
                }
                await FishVariety.create({ name: nameToUse, species: request.parentSpecies });
            }
        }

        request.status = status;
        request.adminComment = adminComment;
        // Optionally update name if admin changed it
        if (finalName) request.name = finalName;

        await request.save();

        res.json({ message: `Request ${status}`, request });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createRequest,
    getRequests,
    handleRequest
};
