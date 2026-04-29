import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token"); // Or however you store your JWT

        if (!token) {
          setError("No token found, please login.");
          setLoading(false);
          return;
        }

        const response = await axios.get("http://localhost:3000/admin/profile", {
          headers: {
            Authorization: `Bearer ${token}`, 
          },
        });

        setUser(response.data.body);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Failed to fetch profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

 return (
  <div 
    className="profile-container d-flex flex-column align-items-center justify-content-center"
    style={{ minHeight: "80vh" }}
  >
    <h2>User Profile</h2>

    {user && (
      <div 
        className="profile-card shadow p-4"
        style={{ width: "400px", borderRadius: "10px" }}
      >
        {user.image && (
          <img
            src={`http://localhost:3000${user.image}`}
            alt="Profile"
            style={{ width: '150px', borderRadius: '50%', display: "block", margin: "0 auto" }}
          />
        )}

        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
        <p><strong>Account Status:</strong> {user.isBlocked ? "Blocked" : "Active"}</p>
      </div>
    )}
  </div>
);
};

export default Profile;