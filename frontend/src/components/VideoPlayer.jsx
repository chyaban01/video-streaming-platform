import "../styles/videoPlayer.css";

function VideoPlayer({ video }) {

    if (!video) {
        return <h2>Loading...</h2>;
    }

    return (
        <div className="video-player">

            <video
                width="100%"
                height="500"
                controls
            >
                <source
                    src={video.videoUrl}
                    type="video/mp4"
                />

                Your browser does not support video.
            </video>

        </div>
    );
}

export default VideoPlayer;