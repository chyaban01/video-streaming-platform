import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/profile.css";

function Profile() {

    return (

        <>
            <Navbar />

            <div className="profile">

                <div className="profile-card">

                    <img
                        src="/images/spiderman.webp"
                        alt="Profile"
                    />

                    <h2>Chyaban Chakrabarty</h2>

                    <p>chyaban@email.com</p>

                    <button>Edit Profile</button>

                </div>

                <div className="profile-details">

                    <h2>Channel Statistics</h2>

                    <div className="profile-stats">

                        <div>
                            <h3>24</h3>
                            <p>Videos</p>
                        </div>

                        <div>
                            <h3>18.4K</h3>
                            <p>Subscribers</p>
                        </div>

                        <div>
                            <h3>1.2M</h3>
                            <p>Views</p>
                        </div>

                    </div>

                    <div className="about">

                        <h2>About</h2>

                        <p>

                            Passionate React Developer and
                            Content Creator sharing programming
                            tutorials.

                        </p>

                    </div>

                </div>

            </div>

            <Footer />

        </>

    )

}

export default Profile;