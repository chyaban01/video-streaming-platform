import { Link } from "react-router-dom";
import "../styles/register.css";

function Register() {

    return (

        <div className="register-container">

            <div className="register-card">
                <h1>StreamHub</h1>
                <h2>Create Your Account </h2>
                <p>Start your streaming journey today.</p>

                <form>
                    <div className="input-group">
                        <label>Full Name</label>

                        <input type="text" placeholder="Enter your full name"/>
                    </div>

                    <div className="input-group">
                        <label>Email Address</label>

                        <input type="email" placeholder="Enter your email" />
                    </div>

                    <div className="input-group">
                        <label>Password</label>

                        <input type="password" placeholder="Enter your password" />
                    </div>

                    <div className="input-group">
                        <label>Confirm Password</label>

                        <input type="password"  placeholder="Confirm password" />
                    </div>

                    <div className="terms">
                        <label>
                            <input type="checkbox" />
                            I agree to the Terms & Conditions
                        </label>
                    </div>

                    <button className="register-btn">
                        Create Account
                    </button>

                </form>
                <p className="login-link">
                    Already have an account?
                    <Link to="/login">
                        Login
                    </Link>

                </p>

            </div>

        </div>

    )

}

export default Register;