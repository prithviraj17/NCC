const cloudinary = require('../utils/cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Upload single image to Cloudinary
const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No image file provided' });
        }

        // Upload to Cloudinary
        const result = await cloudinary.uploader.upload_stream(
            {
                folder: 'ncc_website',
                resource_type: 'image'
            },
            (error, result) => {
                if (error) {
                    console.error('Cloudinary Upload Error:', error);
                    return res.status(500).json({ message: 'Upload failed' });
                }

                res.status(200).json({
                    success: true,
                    message: 'Image uploaded successfully',
                    data: {
                        url: result.secure_url,
                        publicId: result.public_id,
                        format: result.format,
                        bytes: result.bytes,
                        width: result.width,
                        height: result.height
                    }
                });
            }
        ).end(req.file.buffer);
    } catch (error) {
        console.error('Upload Image Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Upload multiple images to Cloudinary
const uploadMultipleImages = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: 'No image files provided' });
        }

        const uploadPromises = req.files.map(file =>
            cloudinary.uploader.upload_stream(
                {
                    folder: 'ncc_website',
                    resource_type: 'image'
                },
                (error, result) => {
                    if (error) {
                        throw new Error('Upload failed');
                    }
                    return {
                        url: result.secure_url,
                        publicId: result.public_id,
                        format: result.format,
                        bytes: result.bytes,
                        width: result.width,
                        height: result.height
                    };
                }
            ).end(file.buffer)
        );

        const results = await Promise.all(uploadPromises);

        res.status(200).json({
            success: true,
            message: `${req.files.length} images uploaded successfully`,
            data: results
        });
    } catch (error) {
        console.error('Upload Multiple Images Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete image from Cloudinary
const deleteImage = async (req, res) => {
    try {
        const { publicId } = req.params;

        // Delete from Cloudinary
        const result = await cloudinary.uploader.destroy(publicId);

        if (result.result === 'ok') {
            res.json({
                success: true,
                message: 'Image deleted successfully'
            });
        } else {
            res.status(400).json({
                success: false,
                message: 'Failed to delete image'
            });
        }
    } catch (error) {
        console.error('Delete Image Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    uploadImage,
    uploadMultipleImages,
    deleteImage
};