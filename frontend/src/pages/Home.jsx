
import { Link } from "react-router-dom";

function Home() {

    return (
        <div className="home-container">

            <nav className="navbar">

                <h2 className="logo">CareerTrack</h2>

                <div className="nav-buttons">
                    <Link to="/login" className="login-btn">
                        Login
                    </Link>

                    <Link to="/register" className="signup-btn">
                        Sign Up
                    </Link>
                </div>

            </nav>

            <section className="hero">

                <h1>
                    Welcome to <span>CareerTrack</span>
                </h1>

                <h2>
                    Take Control of Your Career Journey
                </h2>

                <p>
                    Manage your job applications, track interview progress,
                    organize opportunities, and stay focused on your career goals.
                </p>

                <Link to="/register" className="get-started-btn">
                    Get Started
                </Link>

            </section>

        </div>
    );
}

export default Home;
