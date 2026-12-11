
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getApplications,
    deleteApplication
} from "../services/applicationService";

function Applications() {

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortOrder, setSortOrder] = useState("newest");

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

    const filteredApplications = applications
        .filter(app => {
            const searchText = search.toLowerCase();

            return (
                app.companyName?.toLowerCase().includes(searchText) ||
                app.jobRole?.toLowerCase().includes(searchText)
            );
        })
        .filter(app =>
            statusFilter === "All" ||
            app.status === statusFilter
        )
        .sort((a, b) => {
            const dateA = new Date(a.applicationDate);
            const dateB = new Date(b.applicationDate);

            return sortOrder === "newest"
                ? dateB - dateA
                : dateA - dateB;
        });

    if (loading) {
        return <h2>Loading Applications...</h2>;
    }

    return (
        <div className="dashboard-container">

            <aside className="sidebar">
                <h2>CareerTrack</h2>

                <nav>
                    <a href="/dashboard">Dashboard</a>
                    <a href="/applications">Applications</a>
                    <a href="/profile">Profile</a>
                </nav>

                <button onClick={() => {
                    localStorage.removeItem("token");
                    navigate("/login");
                }}>
                    Logout
                </button>
            </aside>

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <h1>My Applications</h1>

                    <button onClick={() => navigate("/add-application")}>
                        + Add Application
                    </button>
                </header>

                <section className="applications-section">

                    <div className="applications-header">
                        <h2>All Job Applications</h2>
                        <span>
                            {filteredApplications.length} Applications
                        </span>
                    </div>

                    <div className="application-filters">

                        <input
                            type="text"
                            placeholder="Search company or job role..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Selected">Selected</option>
                        </select>

                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                        </select>

                    </div>

                    <div className="table-container">

                        <table className="applications-table">

                            <thead>
                                <tr>
                                    <th>Company</th>
                                    <th>Job Role</th>
                                    <th>Location</th>
                                    <th>Salary</th>
                                    <th>Applied Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredApplications.length > 0 ? (

                                    filteredApplications.map(app => (

                                        <tr key={app.id}>

                                            <td>{app.companyName}</td>
                                            <td>{app.jobRole}</td>
                                            <td>{app.location}</td>
                                            <td>{app.salary}</td>
                                            <td>{app.applicationDate}</td>

                                            <td>
                                                <span className={`status-badge ${app.status?.toLowerCase()}`}>
                                                    {app.status}
                                                </span>
                                            </td>

                                            <td>
                                                <button
                                                    className="edit-btn"
                                                    onClick={() =>
                                                        navigate(`/edit-application/${app.id}`)
                                                    }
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

                                ) : (

                                    <tr>
                                        <td colSpan="7" style={{ textAlign: "center", padding: "25px" }}>
                                            No applications found.
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default Applications;
