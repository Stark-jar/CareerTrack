
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const response = await loginUser({ email, password });

            localStorage.setItem("token", response.token);
            localStorage.setItem("email", response.email);

            navigate("/dashboard");

        } catch (error) {
            setMessage(
                error.response?.data || "Invalid email or password"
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
                    <span className="auth-tagline">YOUR CAREER. YOUR CONTROL.</span>

                    <h1>
                        Build your future,
                        <span> one opportunity at a time.</span>
                    </h1>

                    <p>
                        Organize applications, monitor interview progress
                        and take control of your professional journey.
                    </p>

                    <div className="auth-feature">
                        <span>✓</span> Track every job application
                    </div>

                    <div className="auth-feature">
                        <span>✓</span> Manage your career progress
                    </div>

                    <div className="auth-feature">
                        <span>✓</span> Stay organized and focused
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

                    <span className="auth-welcome-label">WELCOME BACK</span>

                    <h2>Sign in to your account</h2>

                    <p className="auth-subtitle">
                        Enter your details to continue your career journey.
                    </p>

                    <form onSubmit={handleLogin}>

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
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <div className="auth-forgot-row">
                            <Link to="/forgot-password">
                                Forgot Password?
                            </Link>
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? "Signing in..." : "Sign In"}
                        </button>

                    </form>

                    {message && (
                        <p className="auth-message">{message}</p>
                    )}

                    <p className="auth-footer">
                        Don't have an account?
                        <Link to="/register"> Create Account</Link>
                    </p>

                    <Link to="/" className="auth-back-home">
                        ← Back to Home
                    </Link>

                </div>
            </div>

        </div>
    );
}

export default Login;
