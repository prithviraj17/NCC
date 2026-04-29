const express = require('express');
const { protect, checkRole } = require('../middleware/authMiddleware');
const { isEditorOrHigher } = require('../middleware/adminMiddleware');
const contentController = require('../controllers/contentController');

const router = express.Router();

// Public routes - Get content
router.route('/')
    .get(contentController.getAllContent)
    .post(protect, isEditorOrHigher, contentController.createContent);

router.route('/:id')
    .get(contentController.getContentById)
    .put(protect, isEditorOrHigher, contentController.updateContent)
    .delete(protect, isEditorOrHigher, contentController.deleteContent);

// Get content by type
router.get('/type/:type', contentController.getContentByType);

// Get content by key
router.get('/key/:key', contentController.getContentByKey);

module.exports = router;