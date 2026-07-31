import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import VideoCard from "../components/VideoCard";
import Footer from "../components/Footer";
import videos from "../data/videos";
import "../styles/home.css";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      {/* Categories */}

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

      {/* Trending */}

      <section className="trending">

        <h2>🔥 Trending Videos</h2>

        <div className="video-grid">

          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}

        </div>

      </section>

      {/* Why Choose */}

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

      {/* CTA */}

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