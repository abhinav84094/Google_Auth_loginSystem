import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminPendingUsers from "./AdminPendingUsers";

const AdminPanel = ({ token, user, setUser, setToken, setIsAuthenticated }) => {
  const [pendingUsers, setPendingUsers] = useState([]);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    navigate("/login");
  };

  useEffect(() => {
    const fetchPendingUsers = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/admin/pending-users`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        setPendingUsers(res.data.users);
      } catch (err) {
        console.error("Failed to fetch pending users", err);
      }
    };
    fetchPendingUsers();
  }, [token]);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Admin Panel</h2>
      <p>Welcome, {user.name}</p>
      <button onClick={handleLogout} style={{ marginBottom: "1rem" }}>
        Logout
      </button>

      <h3>Pending Users</h3>
      {pendingUsers.length === 0 ? (
        <p>No pending users</p>
      ) : (
        <ul>
          {pendingUsers.map(u => (
            <li key={u._id}>
              {u.name} ({u.email}) - {u.status}
            </li>
          ))}
        </ul>
      )}
      
    </div>
  );
};

export default AdminPanel;
