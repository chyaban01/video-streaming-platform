import Navbar from "../components/Navbar";
import VideoPlayer from "../components/VideoPlayer";
import VideoInfo from "../components/VideoInfo";
import CommentSection from "../components/CommentSection";
import RecommendedVideos from "../components/RecommendedVideos";
import Footer from "../components/Footer";

function Watch(){

return(

<>

<Navbar/>

<div
style={{
display:"flex",
gap:"30px",
padding:"30px"
}}
>

<div style={{flex:3}}>

<VideoPlayer/>

<VideoInfo/>

<CommentSection/>

</div>

<div style={{flex:1}}>

<RecommendedVideos/>

</div>

</div>

<Footer/>

</>

)

}

export default Watch;