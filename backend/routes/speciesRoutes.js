const express = require('express');
const router = express.Router();
const {
    getSpecies,
    createSpecies,
    getVarietiesBySpecies,
    createVariety
} = require('../controllers/speciesController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .get(getSpecies)
    .post(protect, admin, createSpecies);

router.route('/:id/varieties')
    .get(getVarietiesBySpecies);

router.route('/varieties')
    .post(protect, admin, createVariety);

module.exports = router;
