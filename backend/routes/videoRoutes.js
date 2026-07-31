const express = require("express");

console.log("✅ videoRoutes.js loaded");

const router = express.Router();

router.get("/", (req, res) => {
    res.send("Video Routes Working");
});

router.post("/upload", (req, res) => {
    res.send("Upload Route Working");
});

module.exports = router;