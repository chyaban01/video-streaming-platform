import "../styles/videoPlayer.css";

function VideoPlayer() {

    return (

        <div className="video-player">

            <iframe
                width="100%"
                height="500"
                src="https://www.youtube.com/embed/hQAHSlTtcmY"
                title="Video Player"
                allowFullScreen
            ></iframe>

        </div>

    )

}

export default VideoPlayer;