import axios from "axios";

const VIDEO_API = axios.create({
    baseURL: "http://localhost:5000/api/videos",
});

export default VIDEO_API;