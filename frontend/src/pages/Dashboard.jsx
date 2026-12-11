
import { useEffect, useState } from "react";
import {
    getApplications,
    deleteApplication
} from "../services/applicationService";

function Dashboard() {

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
        return <h2>Loading Dashboard...</h2>;
    }

    return (
        <div className="dashboard-container">

            {/* Sidebar */}
            <aside className="sidebar">
                <h2>CareerTrack</h2>

                <nav>
                    <a href="/dashboard">Dashboard</a>
                    <a href="/applications">Applications</a>
                    <a href="/profile">Profile</a>
                </nav>

                <button>Logout</button>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">

                <header className="dashboard-header">
                    <h1>Dashboard</h1>
                    <button>Add New Application</button>
                </header>

                <section className="dashboard-content">
                    <h2>Welcome Back!</h2>
                    <p>Here's your job application overview.</p>


<div className="applications-section">

    <div className="applications-header">
        <h2>Recent Applications</h2>
        <span>{applications.length} Applications</span>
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
                {applications.map((app) => (
                    <tr key={app.id}>
                        <td>{app.companyName}</td>
                        <td>{app.jobRole}</td>
                        <td>{app.location}</td>
                        <td>{app.applicationDate}</td>
                        <td>
                            <span className={`status-badge ${app.status.toLowerCase()}`}>
                                {app.status}
                            </span>
                        </td>
                        <td>
                        <button
                          className="delete-btn"
                           onClick={() => handleDelete(app.id)}
                       >
                               Delete
                          </button>
                    </td>
                    </tr>
                ))}
            </tbody>

        </table>
    </div>

</div>


                    
<div className="summary-cards">

    <div className="summary-card total">
        <h3>Total Applications</h3>
        <h1>{applications.length}</h1>
    </div>

    <div className="summary-card applied">
        <h3>Applied</h3>
        <h1>{appliedCount}</h1>
    </div>

    <div className="summary-card interview">
        <h3>Interview</h3>
        <h1>{interviewCount}</h1>
    </div>

    <div className="summary-card rejected">
        <h3>Rejected</h3>
        <h1>{rejectedCount}</h1>
    </div>

    <div className="summary-card selected">
        <h3>Selected</h3>
        <h1>{selectedCount}</h1>
    </div>

</div>

<div className="chart-section">

    <h2>Application Status Overview</h2>
    <p>Track your job application progress.</p>

    {[
        { name: "Applied", count: appliedCount },
        { name: "Interview", count: interviewCount },
        { name: "Rejected", count: rejectedCount },
        { name: "Selected", count: selectedCount }
    ].map((item) => (

        <div className="chart-row" key={item.name}>

            <span>{item.name}</span>

            <div className="chart-bar-bg">
                <div
                    className={`chart-bar ${item.name.toLowerCase()}`}
                    style={{
                        width: `${
                            item.count /
                            Math.max(
                                appliedCount,
                                interviewCount,
                                rejectedCount,
                                selectedCount,
                                1
                            ) * 100
                        }%`
                    }}
                />
            </div>

            <strong>{item.count}</strong>

        </div>

    ))}

</div>


                </section>

            </main>

        </div>
    );
}

export default Dashboard;
