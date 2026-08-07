const express=require("express");

const cors=require("cors");

require("dotenv").config();

const connectDB=require("./config/db");


const commentRoutes = require("./routes/commentRoutes");

console.log(commentRoutes);
console.log(typeof commentRoutes);

const authRoutes=require("./routes/authRoutes");

const app=express();
const path = require("path");
const videoRoutes = require("./routes/videoRoutes");
console.log("videoRoutes object:", videoRoutes);

connectDB();

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:3000",
    process.env.FRONTEND_URL ? process.env.FRONTEND_URL.replace(/\/$/, "") : ""
].filter(Boolean);

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin) || (origin && origin.endsWith(".vercel.app"))) {
            callback(null, true);
        } else {
            callback(null, true);
        }
    },
    credentials: true
}));

app.use(express.json());

app.use("/uploads",express.static(path.join(__dirname,"uploads")));

app.use("/api/auth",authRoutes);

app.use("/api/videos",videoRoutes);

app.use("/api/comments",commentRoutes);

app.get("/",(req,res)=>{

res.send("Backend Running Successfully 🚀");

});

const PORT=process.env.PORT || 5000;

app.listen(PORT,()=>{

console.log(`Server Running on Port ${PORT}`);

});