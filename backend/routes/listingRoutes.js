const express = require('express');
const router = express.Router();
const {
    createListing,
    getListingsByStall,
    getListingById,
    updateListing,
    deleteListing,
    getAllListings
} = require('../controllers/listingController');
const { protect, seller } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
    .get(getAllListings)
    .post(protect, seller, upload.fields([{ name: 'images', maxCount: 5 }, { name: 'video', maxCount: 1 }]), createListing);

router.route('/stall/:stallId')
    .get(getListingsByStall);

router.route('/:id')
    .get(getListingById)
    .put(protect, seller, updateListing)
    .delete(protect, seller, deleteListing);

module.exports = router;
