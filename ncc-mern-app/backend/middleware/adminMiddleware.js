const User = require('../models/User');
const Admin = require('../models/Admin');

// Check if user is super admin
const isSuperAdmin = async (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, no user found' });
    }

    if (req.user.role !== 'superadmin') {
        return res.status(403).json({ message: 'Access denied, super admin privileges required' });
    }

    next();
};

// Check if user is admin or higher
const isAdmin = async (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, no user found' });
    }

    if (!['admin', 'superadmin'].includes(req.user.role)) {
        return res.status(403).json({ message: 'Access denied, admin privileges required' });
    }

    next();
};

// Check if user is editor or higher
const isEditorOrHigher = async (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, no user found' });
    }

    if (!['editor', 'admin', 'superadmin'].includes(req.user.role)) {
        return res.status(403).json({ message: 'Access denied, editor privileges required' });
    }

    next();
};

// Verify admin exists in admin records
const verifyAdminExists = async (req, res, next) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: 'Email is required' });
        }

        // Check if email ends with @gct.ac.in
        if (!email.endsWith('@gct.ac.in')) {
            return res.status(400).json({ message: 'Email must end with @gct.ac.in' });
        }

        // Check if admin exists in Admin collection
        const adminRecord = await Admin.findOne({
            email: email.toLowerCase(),
            isActive: true
        });

        if (adminRecord) {
            return res.status(400).json({ message: 'Admin already exists' });
        }

        next();
    } catch (error) {
        console.error('Verify admin exists middleware error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    isSuperAdmin,
    isAdmin,
    isEditorOrHigher,
    verifyAdminExists
};