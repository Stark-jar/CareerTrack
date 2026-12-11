
import api from "../api/axiosConfig";

export const registerUser = async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
};

export const loginUser = async (loginData) => {
    const response = await api.post("/auth/login", loginData);
    return response.data;
};

// Check registered email
export const forgotPassword = async (email) => {
    const response = await api.post("/auth/forgot-password", { email });
    return response.data;
};

// Reset password using email and new password
export const resetPassword = async (email, newPassword) => {
    const response = await api.post("/auth/reset-password", {
        email,
        newPassword
    });
    return response.data;
};
