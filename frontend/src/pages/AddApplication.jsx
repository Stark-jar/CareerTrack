
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createApplication } from "../services/applicationService";

function AddApplication() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        companyName: "",
        jobRole: "",
        location: "",
        salary: "",
        applicationDate: "",
        status: "Applied"
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            await createApplication(formData);

            alert("Application added successfully!");

            navigate("/dashboard");

        } catch (error) {
            console.error("Error adding application:", error);

            alert(
                error.response?.data?.message ||
                "Unable to add application. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-application-container">

            <h1>Add New Application</h1>

            <p>Enter the details of the job you applied for.</p>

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

                <button type="submit" disabled={loading}>
                    {loading ? "Saving..." : "Save Application"}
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

export default AddApplication;
