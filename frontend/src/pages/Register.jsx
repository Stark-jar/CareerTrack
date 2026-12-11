
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            await registerUser({
                fullName,
                email,
                password
            });

            setMessage("Registration successful! Redirecting to login...");

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {
            setMessage(
                error.response?.data || "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-brand-panel">
                <Link to="/" className="auth-brand-logo">
                    CareerTrack<span>.</span>
                </Link>

                <div className="auth-brand-content">
                    <span className="auth-tagline">START YOUR JOURNEY</span>

                    <h1>
                        Your next big
                        <span> opportunity begins here.</span>
                    </h1>

                    <p>
                        Create your account and bring all your job
                        applications and career goals into one place.
                    </p>

                    <div className="auth-feature">
                        <span>✓</span> One place for your applications
                    </div>

                    <div className="auth-feature">
                        <span>✓</span> Monitor your interview journey
                    </div>

                    <div className="auth-feature">
                        <span>✓</span> Take the next step in your career
                    </div>
                </div>

                <p className="auth-brand-footer">
                    © 2026 CareerTrack. Your career journey starts here.
                </p>
            </div>

            <div className="auth-form-panel">
                <div className="auth-card">

                    <div className="auth-mobile-logo">
                        CareerTrack<span>.</span>
                    </div>

                    <span className="auth-welcome-label">GET STARTED</span>

                    <h2>Create your account</h2>

                    <p className="auth-subtitle">
                        Join CareerTrack and organize your career journey.
                    </p>

                    <form onSubmit={handleRegister}>

                        <label>Full Name</label>

                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength={6}
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>

                    </form>

                    {message && (
                        <p className="auth-message">{message}</p>
                    )}

                    <p className="auth-footer">
                        Already have an account?
                        <Link to="/login"> Sign In</Link>
                    </p>

                    <Link to="/" className="auth-back-home">
                        ← Back to Home
                    </Link>

                </div>
            </div>

        </div>
    );
}

export default Register;
