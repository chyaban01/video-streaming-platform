import axios from "axios";

const VIDEO_API = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/videos`,
});

export default VIDEO_API;