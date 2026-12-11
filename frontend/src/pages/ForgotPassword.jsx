
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { forgotPassword } from "../services/authService";

function ForgotPassword() {

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const response = await forgotPassword(email);

            setMessage(response);

            navigate("/reset-password", {
                state: { email: email }
            });

        } catch (error) {

            console.error("Forgot Password Error:", error);

            setMessage(
                typeof error.response?.data === "string"
                    ? error.response.data
                    : "Unable to process your request."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>CareerTrack</h1>

                <p className="auth-subtitle">
                    Recover access to your account.
                </p>

                <h2>Forgot Password?</h2>

                <form onSubmit={handleSubmit}>

                    <label>Registered Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your registered email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Checking..." : "Continue"}
                    </button>

                </form>

                {message && (
                    <p className="auth-message">{message}</p>
                )}

                <p className="auth-footer">
                    Remember your password? <Link to="/login">Login</Link>
                </p>

            </div>
        </div>
    );
}

export default ForgotPassword;
