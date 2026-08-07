const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

// Import the controller
const controller = require("../controllers/videoController");

console.log(controller);

const {
    uploadVideo,
    getVideos,
    getVideoById,
    addView,
    likeVideo
} = controller;

// Upload Video
router.post(
    "/upload",
    upload.fields([
        {
            name: "thumbnail",
            maxCount: 1
        },
        {
            name: "video",
            maxCount: 1
        }
    ]),
    uploadVideo
);

// Get All Videos
router.get("/", getVideos);

// Get Single Video
router.get("/:id", getVideoById);

// Increase Views
router.put("/:id/view", addView);

// Like Video
router.put("/:id/like", likeVideo);

module.exports = router;