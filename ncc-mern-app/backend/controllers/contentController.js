const Content = require('../models/Content');
const User = require('../models/User');

// Get all content
const getAllContent = async (req, res) => {
    try {
        const contents = await Content.find()
            .populate('createdBy', 'name email')
            .populate('updatedBy', 'name email')
            .sort({ createdAt: -1 });

        res.json(contents);
    } catch (error) {
        console.error('Get All Content Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get content by ID
const getContentById = async (req, res) => {
    try {
        const content = await Content.findById(req.params.id)
            .populate('createdBy', 'name email')
            .populate('updatedBy', 'name email');

        if (!content) {
            return res.status(404).json({ message: 'Content not found' });
        }

        res.json(content);
    } catch (error) {
        console.error('Get Content By ID Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get content by type
const getContentByType = async (req, res) => {
    try {
        const { type } = req.params;

        const contents = await Content.find({ type })
            .populate('createdBy', 'name email')
            .populate('updatedBy', 'name email')
            .sort({ createdAt: -1 });

        res.json(contents);
    } catch (error) {
        console.error('Get Content By Type Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get content by key
const getContentByKey = async (req, res) => {
    try {
        const { key } = req.params;

        const content = await Content.findOne({ key })
            .populate('createdBy', 'name email')
            .populate('updatedBy', 'name email');

        if (!content) {
            return res.status(404).json({ message: 'Content not found' });
        }

        res.json(content);
    } catch (error) {
        console.error('Get Content By Key Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create content
const createContent = async (req, res) => {
    try {
        const { type, key, value, title, description, imageUrl } = req.body;

        // Check if content with this key already exists
        const existingContent = await Content.findOne({ key });
        if (existingContent) {
            return res.status(400).json({ message: 'Content with this key already exists' });
        }

        const content = new Content({
            type,
            key,
            value,
            title,
            description,
            imageUrl,
            createdBy: req.user._id,
            updatedBy: req.user._id
        });

        const createdContent = await content.save();

        res.status(201).json(createdContent);
    } catch (error) {
        console.error('Create Content Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update content
const updateContent = async (req, res) => {
    try {
        const { type, key, value, title, description, imageUrl } = req.body;

        const content = await Content.findById(req.params.id);

        if (!content) {
            return res.status(404).json({ message: 'Content not found' });
        }

        // Update fields
        content.type = type || content.type;
        content.key = key || content.key;
        content.value = value || content.value;
        content.title = title || content.title;
        content.description = description || content.description;
        content.imageUrl = imageUrl || content.imageUrl;
        content.updatedBy = req.user._id;

        const updatedContent = await content.save();

        res.json(updatedContent);
    } catch (error) {
        console.error('Update Content Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete content
const deleteContent = async (req, res) => {
    try {
        const content = await Content.findById(req.params.id);

        if (!content) {
            return res.status(404).json({ message: 'Content not found' });
        }

        await Content.deleteOne({ _id: req.params.id });

        res.json({ message: 'Content removed successfully' });
    } catch (error) {
        console.error('Delete Content Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getAllContent,
    getContentById,
    getContentByType,
    getContentByKey,
    createContent,
    updateContent,
    deleteContent
};