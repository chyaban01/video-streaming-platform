const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Create folders if they don't exist
const thumbnailDir = "uploads/thumbnails";
const videoDir = "uploads/videos";

if (!fs.existsSync(thumbnailDir)) {
    fs.mkdirSync(thumbnailDir, { recursive: true });
}

if (!fs.existsSync(videoDir)) {
    fs.mkdirSync(videoDir, { recursive: true });
}

const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        if (file.fieldname === "thumbnail") {
            cb(null, thumbnailDir);
        } else if (file.fieldname === "video") {
            cb(null, videoDir);
        }

    },

    filename: function (req, file, cb) {

        cb(
            null,
            Date.now() + "-" + Math.round(Math.random() * 1E9) + path.extname(file.originalname)
        );

    }

});

const upload = multer({ storage });

module.exports = upload;