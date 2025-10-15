// src/services/authService.js
import api from "./api";

// Register user
export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  // Save token in localStorage
  if (response.data.success && response.data.data.token) {
    localStorage.setItem("token", response.data.data.token);
    // Save user data (without token to avoid redundancy)
    const { token, ...userWithoutToken } = response.data.data;
    localStorage.setItem("user", JSON.stringify(userWithoutToken));
  }
  return response.data;
};

// Login user
export const loginUser = async (userData) => {
  const response = await api.post("/auth/login", userData);
  // Save token in localStorage
  if (response.data.success && response.data.data.token) {
    localStorage.setItem("token", response.data.data.token);
    // Save user data (without token to avoid redundancy)
    const { token, ...userWithoutToken } = response.data.data;
    localStorage.setItem("user", JSON.stringify(userWithoutToken));
  }
  return response.data;
};

// Get user profile (protected route)
export const getProfile = async () => {
  const response = await api.get("/auth/profile");
  return response.data;
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

// Get current user from localStorage
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};
