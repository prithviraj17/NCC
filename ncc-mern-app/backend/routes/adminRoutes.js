const express = require('express');
const { protect, checkRole } = require('../middleware/authMiddleware');
const { isSuperAdmin, isAdmin, verifyAdminExists } = require('../middleware/adminMiddleware');
const adminController = require('../controllers/adminController');

const router = express.Router();

// Super admin routes - Manage admins
router.route('/users')
    .get(protect, isAdmin, adminController.getAllAdmins)
    .post(protect, isSuperAdmin, verifyAdminExists, adminController.addAdmin);

router.route('/users/:id')
    .put(protect, isSuperAdmin, adminController.updateAdmin)
    .delete(protect, isSuperAdmin, adminController.removeAdmin);

// Admin management routes
router.put('/role/:id', protect, isSuperAdmin, adminController.updateUserRole);

// Get current user's permissions
router.get('/permissions', protect, adminController.getUserPermissions);

module.exports = router;