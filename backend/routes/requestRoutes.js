const express = require('express');
const router = express.Router();
const {
    createRequest,
    getRequests,
    handleRequest
} = require('../controllers/requestController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, createRequest)
    .get(protect, admin, getRequests);

router.route('/:id')
    .put(protect, admin, handleRequest);

module.exports = router;
