import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import VideoPlayer from "../components/VideoPlayer";
import VideoInfo from "../components/VideoInfo";
import CommentSection from "../components/CommentSection";
import RecommendedVideos from "../components/RecommendedVideos";
import Footer from "../components/Footer";

function Watch() {

    const { id } = useParams();

    const [video, setVideo] = useState(null);

    useEffect(() => {

        const fetchVideo = async () => {

            try {

                // Get video details
                const res = await axios.get(
                    `http://localhost:5000/api/videos/${id}`
                );

                console.log("Watch Video:", res.data);

                setVideo(res.data);

                // Increase view count
                await axios.put(
                    `http://localhost:5000/api/videos/${id}/view`
                );

            } catch (err) {

                console.log(err);

            }

        };

        fetchVideo();

    }, [id]);

    return (
        <>
            <Navbar />

            <div
                style={{
                    display: "flex",
                    gap: "30px",
                    padding: "30px"
                }}
            >
                <div style={{ flex: 3 }}>

                    <VideoPlayer video={video} />

                    <VideoInfo video={video} />

                    <CommentSection />

                </div>

                <div style={{ flex: 1 }}>

                    <RecommendedVideos />

                </div>
            </div>

            <Footer />
        </>
    );

}

export default Watch;