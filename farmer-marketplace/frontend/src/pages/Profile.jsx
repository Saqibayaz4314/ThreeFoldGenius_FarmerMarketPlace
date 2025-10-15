import React, { useEffect, useState } from "react";
import { getProfile } from "../services/authService";
import { FaEnvelope, FaUserEdit, FaSeedling } from "react-icons/fa";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setUser(data.user || data);
      } catch (err) {
        console.error("Profile fetch error:", err);
        setError("Failed to load profile. Please log in again.");
      }
    };
    fetchProfile();
  }, []);

  if (error) return <div className="text-center mt-20 text-red-600">{error}</div>;
  if (!user) return <div className="text-center mt-20 text-green-700">Loading profile...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-cyan-50 flex items-center justify-center py-8 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 w-full max-w-2xl border border-green-100">
        <h1 className="text-3xl font-bold text-green-800 mb-6 text-center">Profile</h1>
        <div className="text-center">
          <img
            src={user.photo || "https://via.placeholder.com/150"}
            alt="Profile"
            className="w-32 h-32 mx-auto rounded-full border-4 border-green-600"
          />
          <h2 className="text-2xl font-semibold mt-4 text-green-800">{user.name}</h2>
          <p className="text-gray-600 flex justify-center items-center gap-2 mt-2">
            <FaEnvelope /> {user.email}
          </p>
          <p className="flex justify-center items-center gap-2 mt-2">
            <FaSeedling className="text-green-600" /> Role: {user.role || "Farmer"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
