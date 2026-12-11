
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    getApplications,
    deleteApplication
} from "../services/applicationService";

function Dashboard() {

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const appliedCount = applications.filter(
        app => app.status === "Applied"
    ).length;

    const interviewCount = applications.filter(
        app => app.status === "Interview"
    ).length;

    const rejectedCount = applications.filter(
        app => app.status === "Rejected"
    ).length;

    const selectedCount = applications.filter(
        app => app.status === "Selected"
    ).length;

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmDelete) return;

        try {
            await deleteApplication(id);

            setApplications(prev =>
                prev.filter(app => app.id !== id)
            );

            alert("Application deleted successfully!");

        } catch (error) {
            console.error("Delete error:", error);
            alert("Unable to delete application.");
        }
    };

    const handleEdit = (id) => {
        navigate(`/edit-application/${id}`);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    useEffect(() => {

        const fetchApplications = async () => {

            try {
                const data = await getApplications();
                setApplications(data);

            } catch (error) {
                console.error("Error fetching applications:", error);

            } finally {
                setLoading(false);
            }
        };

        fetchApplications();

    }, []);

    if (loading) {
        return (
            <div className="dashboard-loading">
                <h2>Loading your dashboard...</h2>
            </div>
        );
    }

    const statusData = [
        { name: "Applied", count: appliedCount },
        { name: "Interview", count: interviewCount },
        { name: "Rejected", count: rejectedCount },
        { name: "Selected", count: selectedCount }
    ];

    const maxCount = Math.max(
        appliedCount,
        interviewCount,
        rejectedCount,
        selectedCount,
        1
    );

    return (

        <div className="dashboard-container">

            {/* Sidebar */}
            <aside className="sidebar">

                <div className="sidebar-brand">
                    <h2>CareerTrack</h2>
                    <span>Your Career Companion</span>
                </div>

                <nav className="sidebar-nav">

                    <Link to="/dashboard" className="active">
                        <span>▦</span> Dashboard
                    </Link>

                    <Link to="/applications">
                        <span>▤</span> Applications
                    </Link>

                    <Link to="/profile">
                        <span>◉</span> Profile
                    </Link>

                </nav>

                <div className="sidebar-bottom">
                    <button onClick={handleLogout}>
                        <span>↪</span> Logout
                    </button>
                </div>

            </aside>

            {/* Main Content */}
            <main className="dashboard-main">

                {/* Header */}
                <header className="dashboard-header">

                    <div>
                        <h1>Dashboard</h1>
                        <p>Manage your career journey in one place.</p>
                    </div>

                    <button
                        className="dashboard-add-btn"
                        onClick={() => navigate("/add-application")}
                    >
                        + Add Application
                    </button>

                </header>

                <section className="dashboard-content">

                    {/* Welcome Section */}
                    <div className="dashboard-welcome">

                        <div>
                            <span className="welcome-label">
                                YOUR CAREER OVERVIEW
                            </span>

                            <h2>Welcome Back! 👋</h2>

                            <p>
                                Keep moving forward. Every application
                                brings you closer to your dream job.
                            </p>
                        </div>

                        <div className="welcome-decoration">
                            <span>🚀</span>
                        </div>

                    </div>

                    {/* Summary Cards */}
                    <section className="summary-section">

                        <div className="section-heading">
                            <h2>Application Summary</h2>
                            <p>Your job search at a glance.</p>
                        </div>

                        <div className="summary-cards">

                            <div className="summary-card total">
                                <div className="summary-icon">📁</div>
                                <p>Total Applications</p>
                                <h1>{applications.length}</h1>
                            </div>

                            <div className="summary-card applied">
                                <div className="summary-icon">📨</div>
                                <p>Applied</p>
                                <h1>{appliedCount}</h1>
                            </div>

                            <div className="summary-card interview">
                                <div className="summary-icon">🎯</div>
                                <p>Interview</p>
                                <h1>{interviewCount}</h1>
                            </div>

                            <div className="summary-card rejected">
                                <div className="summary-icon">📉</div>
                                <p>Rejected</p>
                                <h1>{rejectedCount}</h1>
                            </div>

                            <div className="summary-card selected">
                                <div className="summary-icon">🏆</div>
                                <p>Selected</p>
                                <h1>{selectedCount}</h1>
                            </div>

                        </div>

                    </section>

                    {/* Chart Section */}
                    <section className="chart-section">

                        <div className="section-heading">
                            <h2>Application Status Overview</h2>
                            <p>Track your job application progress.</p>
                        </div>

                        {statusData.map((item) => (

                            <div className="chart-row" key={item.name}>

                                <span>{item.name}</span>

                                <div className="chart-bar-bg">

                                    <div
                                        className={`chart-bar ${item.name.toLowerCase()}`}
                                        style={{
                                            width: `${item.count / maxCount * 100}%`
                                        }}
                                    />

                                </div>

                                <strong>{item.count}</strong>

                            </div>

                        ))}

                    </section>

                    {/* Recent Applications */}
                    <section className="applications-section">

                        <div className="applications-header">

                            <div>
                                <h2>Recent Applications</h2>
                                <p>Keep track of your latest opportunities.</p>
                            </div>

                            <Link to="/applications">
                                View All →
                            </Link>

                        </div>

                        <div className="table-container">

                            <table className="applications-table">

                                <thead>
                                    <tr>
                                        <th>Company</th>
                                        <th>Job Role</th>
                                        <th>Location</th>
                                        <th>Applied Date</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {applications.length === 0 ? (

                                        <tr>
                                            <td colSpan="6" className="empty-applications">
                                                No applications yet. Start by adding your first application!
                                            </td>
                                        </tr>

                                    ) : (

                                        applications.slice(0, 5).map((app) => (

                                            <tr key={app.id}>

                                                <td>{app.companyName}</td>
                                                <td>{app.jobRole}</td>
                                                <td>{app.location}</td>
                                                <td>{app.applicationDate}</td>

                                                <td>
                                                    <span className={`status-badge ${(app.status || "").toLowerCase()}`}>
                                                        {app.status}
                                                    </span>
                                                </td>

                                                <td>
                                                    <button
                                                        className="edit-btn"
                                                        onClick={() => handleEdit(app.id)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="delete-btn"
                                                        onClick={() => handleDelete(app.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>

                                            </tr>

                                        ))

                                    )}

                                </tbody>

                            </table>

                        </div>

                    </section>

                </section>

            </main>

        </div>
    );
}

export default Dashboard;
