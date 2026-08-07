import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import API from "../api/auth";
import "../styles/login.css";

function Login() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const handleLogin = async (e) => {

        e.preventDefault();

        if (!formData.email || !formData.password) {
            alert("Please enter your email and password.");
            return;
        }

        try {

            const response = await API.post("/login", formData);

            // Save token
            localStorage.setItem("token", response.data.token);

            // Save user details
            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            alert(response.data.message);

            navigate("/home");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Invalid Email or Password"
            );

        }

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>StreamHub</h1>

                <h2>Welcome Back</h2>

                <p>Sign in to continue streaming.</p>

                <form onSubmit={handleLogin}>

                    <div className="input-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="input-group">

                        <label>Password</label>

                        <div className="password-input-container">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <div className="password-toggle-wrapper">
                                <button
                                    type="button"
                                    className="password-toggle-btn"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "hide password" : "show password"}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                                <span className="password-tooltip">
                                    {showPassword ? "hide password" : "show password"}
                                </span>
                            </div>
                        </div>

                    </div>

                    <div className="login-options">

                        <label>

                            <input type="checkbox" />

                            Remember Me

                        </label>

                        <a href="#">Forgot Password?</a>

                    </div>

                    <button
                        type="submit"
                        className="login-btn"
                    >
                        Login
                    </button>

                </form>

                <p className="register-link">

                    Don't have an account?

                    <Link to="/register">
                        Register
                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;