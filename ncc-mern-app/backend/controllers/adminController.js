const User = require('../models/User');
const Admin = require('../models/Admin');

// Get all admins
const getAllAdmins = async (req, res) => {
    try {
        const admins = await Admin.find()
            .populate('assignedBy', 'name email')
            .sort({ createdAt: -1 });

        res.json(admins);
    } catch (error) {
        console.error('Get All Admins Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Add admin
const addAdmin = async (req, res) => {
    try {
        const { email, role = 'admin' } = req.body;

        // Validate email format
        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: 'Invalid email format' });
        }

        // Ensure email ends with @gct.ac.in
        if (!email.endsWith('@gct.ac.in')) {
            return res.status(400).json({ message: 'Email must end with @gct.ac.in' });
        }

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({
            email: email.toLowerCase(),
            isActive: true
        });

        if (existingAdmin) {
            return res.status(400).json({ message: 'Admin already exists' });
        }

        // Create new admin record
        const newAdmin = new Admin({
            email: email.toLowerCase(),
            assignedBy: req.user._id,
            role: role
        });

        await newAdmin.save();

        res.status(201).json({
            success: true,
            message: 'Admin added successfully',
            admin: newAdmin
        });
    } catch (error) {
        console.error('Add Admin Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update admin
const updateAdmin = async (req, res) => {
    try {
        const { id } = req.params;
        const { isActive } = req.body;

        const admin = await Admin.findById(id);

        if (!admin) {
            return res.status(404).json({ message: 'Admin not found' });
        }

        // Update admin status
        if (isActive !== undefined) {
            admin.isActive = isActive;
        }

        await admin.save();

        res.json({
            success: true,
            message: 'Admin updated successfully',
            admin
        });
    } catch (error) {
        console.error('Update Admin Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Remove admin
const removeAdmin = async (req, res) => {
    try {
        const { id } = req.params;

        const admin = await Admin.findById(id);

        if (!admin) {
            return res.status(404).json({ message: 'Admin not found' });
        }

        // Soft delete - set isActive to false
        admin.isActive = false;
        await admin.save();

        // Also deactivate the corresponding user if exists
        const user = await User.findOne({ email: admin.email });
        if (user) {
            user.isActive = false;
            await user.save();
        }

        res.json({
            success: true,
            message: 'Admin removed successfully'
        });
    } catch (error) {
        console.error('Remove Admin Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update user role
const updateUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        // Validate role
        const validRoles = ['viewer', 'editor', 'admin'];
        if (!validRoles.includes(role)) {
            return res.status(400).json({ message: 'Invalid role' });
        }

        const admin = await Admin.findById(id);

        if (!admin) {
            return res.status(404).json({ message: 'Admin not found' });
        }

        // Update admin role
        admin.role = role;
        await admin.save();

        // Update corresponding user role if exists
        const user = await User.findOne({ email: admin.email });
        if (user) {
            user.role = role;
            await user.save();
        }

        res.json({
            success: true,
            message: 'Admin role updated successfully',
            admin
        });
    } catch (error) {
        console.error('Update User Role Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get user permissions
const getUserPermissions = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('role');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Define permissions based on role
        const permissions = {
            role: user.role,
            canView: true, // Everyone can view
            canEdit: ['editor', 'admin', 'superadmin'].includes(user.role),
            canManageUsers: ['admin', 'superadmin'].includes(user.role),
            canDelete: ['admin', 'superadmin'].includes(user.role)
        };

        res.json(permissions);
    } catch (error) {
        console.error('Get User Permissions Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getAllAdmins,
    addAdmin,
    updateAdmin,
    removeAdmin,
    updateUserRole,
    getUserPermissions
};