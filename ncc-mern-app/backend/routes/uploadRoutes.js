const express = require('express');
const multer = require('multer');
const { protect, checkRole } = require('../middleware/authMiddleware');
const { isEditorOrHigher } = require('../middleware/adminMiddleware');
const uploadController = require('../controllers/uploadController');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.memoryStorage(); // Store in memory for Cloudinary upload
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        // Accept only images
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'), false);
        }
    }
});

// Upload single image
router.post('/image', protect, isEditorOrHigher, upload.single('image'), uploadController.uploadImage);

// Upload multiple images
router.post('/images', protect, isEditorOrHigher, upload.array('images', 10), uploadController.uploadMultipleImages);

// Delete image from Cloudinary
router.delete('/image/:publicId', protect, isEditorOrHigher, uploadController.deleteImage);

module.exports = router;