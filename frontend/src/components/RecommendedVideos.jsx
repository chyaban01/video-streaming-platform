import videos from "../data/videos";
import VideoCard from "./VideoCard";

function RecommendedVideos(){

return(

<div>

<h2>Recommended</h2>

{

videos.map((video)=>(

<VideoCard

key={video.id}

video={video}

/>

))

}

</div>

)

}

export default RecommendedVideos;