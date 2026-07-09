import "../styles/videoCard.css";

function VideoCard({ video }) {

    return (

        <div className="video-card">

            <img src={video.thumbnail} alt={video.title} />

            <div className="video-info">

                <h3>{video.title}</h3>

                <p>{video.creator}</p>

                <span>{video.views}</span>

                <span> • {video.duration}</span>

            </div>

        </div>

    );

}

export default VideoCard;