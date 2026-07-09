import "../styles/navbar.css";
import { Link } from "react-router-dom";

function Navbar() {

    return (

        <nav className="navbar">

            <h2>Stream Hub</h2>

            <ul>

                <li><Link to="/">Home</Link></li>

                <li><Link to="/upload">Upload</Link></li>

                <li><Link to="/dashboard">Dashboard</Link></li>

                <li><Link to="/login">Login</Link></li>

            </ul>

        </nav>

    );

}

export default Navbar;