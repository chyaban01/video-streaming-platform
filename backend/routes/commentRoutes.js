const express = require("express");

const router = express.Router();

const {
    addComment,
    getComments
} = require("../controllers/commentController");

// Add a comment
router.post("/", addComment);

// Get comments for a video
router.get("/:videoId", getComments);

module.exports = router;