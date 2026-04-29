const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// Google Auth Callback
const googleAuthCallback = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication failed'
            });
        }

        const token = generateToken(req.user._id);

        // Send token in HTTP-only cookie and response
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
            sameSite: 'strict'
        });

        res.redirect(`${process.env.FRONTEND_URL}/admin?token=${token}`);
    } catch (error) {
        console.error('Google Auth Callback Error:', error);
        res.status(500).json({
            success: false,
            message: 'Authentication failed'
        });
    }
};

// Get current user
const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            picture: user.picture
        });
    } catch (error) {
        console.error('Get Current User Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Logout
const logout = async (req, res) => {
    try {
        // Clear the token cookie
        res.clearCookie('token');

        res.json({ message: 'Logged out successfully' });
    } catch (error) {
        console.error('Logout Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    googleAuthCallback,
    getCurrentUser,
    logout
};