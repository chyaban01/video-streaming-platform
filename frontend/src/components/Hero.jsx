import { Link } from "react-router-dom";
import "../styles/hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay">

        <div className="hero-content">

          <h1>Unlimited Movies, Videos & Learning</h1>

          <p>
            Stream high-quality videos, upload your own content,
            and enjoy a premium experience with StreamHub.
          </p>

          <div className="hero-buttons">

            <Link to="/watch">
              <button className="watch-btn">
                ▶ Watch Now
              </button>
            </Link>

            <Link to="/subscription">
              <button className="premium-btn">
                ⭐ Go Premium
              </button>
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;