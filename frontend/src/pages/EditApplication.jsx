
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getApplications,
    updateApplication
} from "../services/applicationService";

function EditApplication() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [formData, setFormData] = useState({
        companyName: "",
        jobRole: "",
        location: "",
        salary: "",
        applicationDate: "",
        status: "Applied"
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Fetch existing application details
    useEffect(() => {

        const fetchApplication = async () => {

            try {
                const applications = await getApplications();

                const application = applications.find(
                    app => String(app.id) === id
                );

                if (!application) {
                    setError("Application not found.");
                    return;
                }

                setFormData({
                    companyName: application.companyName || "",
                    jobRole: application.jobRole || "",
                    location: application.location || "",
                    salary: application.salary || "",
                    applicationDate: application.applicationDate || "",
                    status: application.status || "Applied"
                });

            } catch (error) {
                console.error("Error fetching application:", error);
                setError("Unable to load application details.");

            } finally {
                setLoading(false);
            }
        };

        fetchApplication();

    }, [id]);

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Update application
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {
            setSaving(true);

            await updateApplication(id, formData);

            alert("Application updated successfully!");

            navigate("/dashboard");

        } catch (error) {
            console.error("Error updating application:", error);

            alert(
                error.response?.data?.message ||
                "Unable to update application. Please try again."
            );

        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <h2>Loading Application...</h2>;
    }

    if (error) {
        return (
            <div className="add-application-container">
                <h2>{error}</h2>

                <button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </button>
            </div>
        );
    }

    return (

        <div className="add-application-container">

            <h1>Edit Application</h1>

            <p>Update your job application details.</p>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Company Name</label>

                    <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Enter company name"
                        required
                    />
                </div>

                <div>
                    <label>Job Role</label>

                    <input
                        type="text"
                        name="jobRole"
                        value={formData.jobRole}
                        onChange={handleChange}
                        placeholder="Enter job role"
                        required
                    />
                </div>

                <div>
                    <label>Location</label>

                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Enter location"
                        required
                    />
                </div>

                <div>
                    <label>Salary</label>

                    <input
                        type="text"
                        name="salary"
                        value={formData.salary}
                        onChange={handleChange}
                        placeholder="Example: 5 LPA"
                        required
                    />
                </div>

                <div>
                    <label>Application Date</label>

                    <input
                        type="date"
                        name="applicationDate"
                        value={formData.applicationDate}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Status</label>

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Selected">Selected</option>
                    </select>
                </div>

                <button type="submit" disabled={saving}>
                    {saving ? "Updating..." : "Update Application"}
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/dashboard")}
                >
                    Cancel
                </button>

            </form>

        </div>
    );
}

export default EditApplication;
