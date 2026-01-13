const express = require('express');
const router = express.Router();
const {
    getMyStall,
    createStall,
    updateStall,
    deleteStall,
    getAllStalls,
    getStallById
} = require('../controllers/stallController');
const { protect, seller } = require('../middleware/authMiddleware');

router.route('/')
    .get(getAllStalls)
    .post(protect, seller, createStall);

router.route('/me')
    .get(protect, seller, getMyStall)
    .put(protect, seller, updateStall)
    .delete(protect, seller, deleteStall);

router.route('/:id')
    .get(getStallById);

module.exports = router;
