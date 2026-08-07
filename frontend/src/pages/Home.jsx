import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import VideoCard from "../components/VideoCard";
import Footer from "../components/Footer";

import VIDEO_API from "../api/video";

import "../styles/home.css";

function Home() {

    const [videos, setVideos] = useState([]);

    useEffect(() => {

        fetchVideos();

    }, []);

    const fetchVideos = async () => {
    try {
        const response = await VIDEO_API.get("/");

        console.log("API Response:", response.data);

        setVideos(response.data);
    } catch (error) {
        console.log("API Error:", error);
    }
};

    return (

        <>

            <Navbar />

            <Hero />

            <section className="categories">

                <h2>Browse Categories</h2>

                <div className="category-list">

                    <div>💻 Technology</div>
                    <div>🎮 Gaming</div>
                    <div>🎵 Music</div>
                    <div>🎬 Movies</div>
                    <div>⚽ Sports</div>
                    <div>📚 Education</div>

                </div>

            </section>

            <section className="trending">

                <h2>🔥 Uploaded Videos</h2>

                <div className="video-grid">

                    {videos.length > 0 ? (

                        videos.map((video) => (

                            <VideoCard
                                key={video._id}
                                video={video}
                            />

                        ))

                    ) : (

                        <h3>No Videos Uploaded Yet</h3>

                    )}

                </div>

            </section>

            <section className="features">

                <h2>Why Choose StreamHub?</h2>

                <div className="feature-grid">

                    <div className="feature-card">
                        <h3>⚡ Fast Streaming</h3>
                        <p>Watch videos instantly with smooth playback.</p>
                    </div>

                    <div className="feature-card">
                        <h3>☁ Cloud Uploads</h3>
                        <p>Upload and manage your videos securely.</p>
                    </div>

                    <div className="feature-card">
                        <h3>🎬 HD Quality</h3>
                        <p>Enjoy crystal-clear video quality.</p>
                    </div>

                    <div className="feature-card">
                        <h3>💎 Premium Plans</h3>
                        <p>Unlock exclusive features with Premium.</p>
                    </div>

                </div>

            </section>

            <section className="cta">

                <h2>Ready to Start Streaming?</h2>

                <p>Join thousands of creators and viewers on StreamHub.</p>

                <button>Get Started</button>

            </section>

            <Footer />

        </>

    );

}

export default Home;