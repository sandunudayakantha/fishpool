const Listing = require('../models/Listing');
const Stall = require('../models/Stall');

// @desc    Create a listing
// @route   POST /api/listings
// @access  Private/Seller
const createListing = async (req, res) => {
    try {
        const stall = await Stall.findOne({ owner: req.user._id });

        if (!stall) {
            return res.status(404).json({ message: 'You need a stall to create listings' });
        }

        // Process File Uploads
        let imagePaths = [];
        let videoPath = "";

        if (req.files) {
            if (req.files.images) {
                // Determine base URL dynamically or use relative path
                // For local dev, relative path '/uploads/filename' works well if served safely
                imagePaths = req.files.images.map(file => `/uploads/${file.filename}`);
            }
            if (req.files.video) {
                videoPath = `/uploads/${req.files.video[0].filename}`;
            }
        }

        // Handle JSON strings for nested objects (FormData limitation)
        let price = req.body.price;
        if (typeof price === 'string') {
            try { price = JSON.parse(price); } catch (e) { }
        }

        let feedingDetails = req.body.feedingDetails;
        if (typeof feedingDetails === 'string') {
            try { feedingDetails = JSON.parse(feedingDetails); } catch (e) { }
        }

        const listing = new Listing({
            ...req.body,
            price,
            feedingDetails,
            stall: stall._id,
            images: imagePaths.length > 0 ? imagePaths : (req.body.images || []), // Fallback to body images if no files (legacy URL support)
            video: videoPath || req.body.video // Fallback
        });

        const createdListing = await listing.save();
        res.status(201).json(createdListing);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get listings by stall ID
// @route   GET /api/listings/stall/:stallId
// @access  Public
const getListingsByStall = async (req, res) => {
    try {
        const listings = await Listing.find({ stall: req.params.stallId })
            .populate('species', 'name')
            .populate('variety', 'name');
        res.json(listings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single listing by ID
// @route   GET /api/listings/:id
// @access  Public
const getListingById = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id)
            .populate('species', 'name')
            .populate('variety', 'name')
            .populate('stall', 'name location'); // Added population for stall

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }
        res.json(listing);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update listing
// @route   PUT /api/listings/:id
// @access  Private/Seller
const updateListing = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        // Verify ownership via stall
        const stall = await Stall.findOne({ owner: req.user._id });
        if (!stall || listing.stall.toString() !== stall._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        Object.assign(listing, req.body);
        const updatedListing = await listing.save();
        res.json(updatedListing);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete listing
// @route   DELETE /api/listings/:id
// @access  Private/Seller
const deleteListing = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }

        const stall = await Stall.findOne({ owner: req.user._id });
        if (!stall || listing.stall.toString() !== stall._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        await listing.deleteOne();
        res.json({ message: 'Listing removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all listings (Search)
// @route   GET /api/listings
// @access  Public
const getAllListings = async (req, res) => {
    try {
        // Basic filtering can be added here via req.query
        const listings = await Listing.find({})
            .populate('species', 'name')
            .populate('variety', 'name')
            .populate('stall', 'name location');
        res.json(listings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    createListing,
    getListingsByStall,
    getListingById,
    updateListing,
    deleteListing,
    getAllListings
};
