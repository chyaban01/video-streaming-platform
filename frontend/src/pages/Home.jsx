import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import VideoCard from "../components/VideoCard";
import videos from "../data/videos";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import "../styles/home.css";
function Home() {

  return (
    <>

      <Navbar />

      <Hero />

      <div style={{ padding: "40px" }}>

        <h2 style={{ marginBottom: "20px" }}>
           Trending Videos
        </h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
            />
          ))}
        </div>

      </div>

      <div style={{ textAlign: "center", margin: "30px 0" }}>
    <Link to="/subscription">
        <button className="premium-btn">
             Get Premium
        </button>
    </Link>
</div>

      <Footer/>

    </>
  );
}

export default Home;