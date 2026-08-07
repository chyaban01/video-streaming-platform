import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/videoInfo.css";

function VideoInfo({ video }) {

    const [likes, setLikes] = useState(0);

    useEffect(() => {
        if (video) {
            setLikes(video.likes);
        }
    }, [video]);

    const handleLike = async () => {

        try {

            const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
            const res = await axios.put(
                `${API_URL}/api/videos/${video._id}/like`
            );

            setLikes(res.data.likes);

        } catch (err) {

            console.log(err);

        }

    };

    if (!video) {
        return <h2>Loading...</h2>;
    }

    return (

        <div className="video-info-container">

            <h2>{video.title}</h2>

            <p>
                👁 {video.views} Views • ❤️ {likes} Likes
            </p>

            <div className="buttons">

                <button onClick={handleLike}>
                    👍 Like
                </button>

                <button>
                    🔗 Share
                </button>

                <button>
                    ❤️ Subscribe
                </button>

            </div>

            <div className="description">

                <h3>Description</h3>

                <p>{video.description}</p>

            </div>

        </div>

    );

}

export default VideoInfo;