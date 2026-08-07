const Video = require("../models/Video");

// Upload Video
const uploadVideo = async (req, res) => {
    try {
        const { title, description, category, uploadedBy } = req.body;

        if (!req.files.thumbnail || !req.files.video) {
            return res.status(400).json({
                success: false,
                message: "Thumbnail and Video are required"
            });
        }

        const newVideo = await Video.create({
            title,
            description,
            category,
            uploadedBy,
            thumbnail: req.files.thumbnail[0].path,
            videoUrl: req.files.video[0].path
        });

        res.status(201).json({
            success: true,
            message: "Video Uploaded Successfully",
            video: newVideo
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Videos
const getVideos = async (req, res) => {
    try {
        const videos = await Video.find().sort({ createdAt: -1 });

        const formattedVideos = videos.map(video => ({
            _id: video._id,
            title: video.title,
            description: video.description,
            category: video.category,
            thumbnail: `http://localhost:5000/${video.thumbnail.replace(/\\/g, "/")}`,
            videoUrl: `http://localhost:5000/${video.videoUrl.replace(/\\/g, "/")}`,
            views: video.views,
            likes: video.likes,
            createdAt: video.createdAt
        }));

        res.json(formattedVideos);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Single Video
const getVideoById = async (req, res) => {
    try {
        const video = await Video.findById(req.params.id);

        if (!video) {
            return res.status(404).json({
                message: "Video not found"
            });
        }

        res.json({
            _id: video._id,
            title: video.title,
            description: video.description,
            category: video.category,
            thumbnail: `http://localhost:5000/${video.thumbnail.replace(/\\/g, "/")}`,
            videoUrl: `http://localhost:5000/${video.videoUrl.replace(/\\/g, "/")}`,
            views: video.views,
            likes: video.likes,
            createdAt: video.createdAt
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add View
const addView = async (req, res) => {
    try {
        const video = await Video.findById(req.params.id);

        if (!video) {
            return res.status(404).json({
                message: "Video not found"
            });
        }

        video.views += 1;

        await video.save();

        res.json({
            success: true,
            views: video.views
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Like Video
const likeVideo = async (req, res) => {
    try {
        const video = await Video.findById(req.params.id);

        if (!video) {
            return res.status(404).json({
                message: "Video not found"
            });
        }

        video.likes += 1;

        await video.save();

        res.json({
            success: true,
            likes: video.likes
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    uploadVideo,
    getVideos,
    getVideoById,
    addView,
    likeVideo
};