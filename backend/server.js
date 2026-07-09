const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Video Streaming Platform API is Running");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});