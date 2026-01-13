const express = require('express');
const router = express.Router();
const {
    registerUser,
    loginUser,
    logoutUser,
    switchMode,
    updateProfile
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.post('/switch-mode', protect, switchMode);
router.put('/profile', protect, updateProfile);

module.exports = router;
