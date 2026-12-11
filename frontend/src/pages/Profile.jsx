
import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function Profile() {
    const [profile, setProfile] = useState({
        fullName: "",
        email: "",
        createdAt: ""
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [message, setMessage] = useState("");
    const [passwordMessage, setPasswordMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [changingPassword, setChangingPassword] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/profile");
                setProfile(response.data);
            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Unable to load profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleProfileChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setSaving(true);

        try {
            const response = await api.put("/profile", {
                fullName: profile.fullName,
                email: profile.email
            });

            setProfile({
                ...profile,
                ...response.data
            });

            setMessage("Profile updated successfully!");
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                error.response?.data ||
                "Unable to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        setPasswordMessage("");

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setPasswordMessage("New passwords do not match.");
            return;
        }

        if (passwordData.newPassword.length < 8) {
            setPasswordMessage("Password must contain at least 8 characters.");
            return;
        }

        setChangingPassword(true);

        try {
            const response = await api.put("/profile/change-password", {
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword
            });

            setPasswordMessage(response.data);

            setPasswordData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });
        } catch (error) {
            setPasswordMessage(
                error.response?.data ||
                "Unable to change password."
            );
        } finally {
            setChangingPassword(false);
        }
    };

    if (loading) {
        return <div className="profile-container">Loading profile...</div>;
    }

    return (
        <div className="profile-container">

            <div className="profile-header">
                <h1>My Profile</h1>
                <p>Manage your personal information and account security.</p>
            </div>

            {/* Personal Information */}
            <div className="profile-card">
                <h2>Personal Information</h2>

                {message && <p>{message}</p>}

                <form onSubmit={handleProfileSubmit}>

                    <div className="profile-form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            value={profile.fullName}
                            onChange={handleProfileChange}
                            required
                        />
                    </div>

                    <div className="profile-form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={profile.email}
                            onChange={handleProfileChange}
                            required
                        />
                    </div>

                    <button type="submit" disabled={saving}>
                        {saving ? "Saving..." : "Save Changes"}
                    </button>

                </form>

                <p className="profile-created">
                    Account Created: {profile.createdAt || "Not available"}
                </p>
            </div>

            {/* Change Password */}
            <div className="profile-card">
                <h2>Change Password</h2>
                <p>Keep your account secure with a strong password.</p>

                {passwordMessage && <p>{passwordMessage}</p>}

                <form onSubmit={handlePasswordChange}>

                    <div className="profile-form-group">
                        <label>Current Password</label>
                        <input
                            type="password"
                            value={passwordData.currentPassword}
                            onChange={(e) =>
                                setPasswordData({
                                    ...passwordData,
                                    currentPassword: e.target.value
                                })
                            }
                            required
                        />
                    </div>

                    <div className="profile-form-group">
                        <label>New Password</label>
                        <input
                            type="password"
                            value={passwordData.newPassword}
                            onChange={(e) =>
                                setPasswordData({
                                    ...passwordData,
                                    newPassword: e.target.value
                                })
                            }
                            minLength={8}
                            required
                        />
                    </div>

                    <div className="profile-form-group">
                        <label>Confirm New Password</label>
                        <input
                            type="password"
                            value={passwordData.confirmPassword}
                            onChange={(e) =>
                                setPasswordData({
                                    ...passwordData,
                                    confirmPassword: e.target.value
                                })
                            }
                            minLength={8}
                            required
                        />
                    </div>

                    <button type="submit" disabled={changingPassword}>
                        {changingPassword
                            ? "Changing Password..."
                            : "Change Password"}
                    </button>

                </form>
            </div>

        </div>
    );
}

export default Profile;
