import { Link } from "react-router-dom";

function VideoCard({ video }) {
    return (
        <Link to={`/watch/${video._id}`}>
            <div
                style={{
                    border: "1px solid white",
                    padding: "10px",
                    margin: "10px",
                    cursor: "pointer"
                }}
            >
                <img
                    src={video.thumbnail}
                    alt={video.title}
                    width="250"
                />

                <h3>{video.title}</h3>
            </div>
        </Link>
    );
}

export default VideoCard;