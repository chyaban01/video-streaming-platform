import "../styles/navbar.css";
import { Link } from "react-router-dom";
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {

    return (

        <nav className="navbar">

            <div className="logo">
                🎬 <span>StreamHub</span>
            </div>

            <ul className="nav-links">

                <li><Link to="/">Home</Link></li>

                <li><Link to="/upload">Upload</Link></li>

                <li><Link to="/dashboard">Dashboard</Link></li>
                
                <li><Link to="/subscription">Subscription</Link></li>

            </ul>

            <div className="search-box">

                <FaSearch />

                <input
                    type="text"
                    placeholder="Search videos..."
                />

            </div>

            <div className="nav-icons">

    <FaBell className="bell-icon" />

    <Link to="/profile">
        <FaUserCircle className="profile-icon" />
    </Link>

    <Link className="login-btn" to="/login">
        Login
    </Link>

</div>

        </nav>

    )

}

export default Navbar;