const express = require('express');
const passport = require('passport');
const { protect } = require('../middleware/authMiddleware');
const authController = require('../controllers/authController');

const router = express.Router();

// Google OAuth routes
router.get('/google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback',
    passport.authenticate('google', { session: true }),
    authController.googleAuthCallback
);

// Get current user
router.get('/profile', protect, authController.getCurrentUser);

// Logout
router.post('/logout', authController.logout);

module.exports = router;