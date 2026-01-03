// AdminPendingUsers.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminPendingUsers = ({ token }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch pending users
  useEffect(() => {
    const fetchPendingUsers = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/pending-users`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setUsers(res.data.users);
      } catch (err) {
        console.error("Error fetching pending users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPendingUsers();
  }, [token]);

  const handleAction = async (userId, action) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/admin/${action}/${userId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // update state locally
      setUsers(users.filter(u => u._id !== userId));
      alert(`User ${action}d successfully`);
    } catch (err) {
      console.error(`Error ${action} user:`, err);
      alert(err.response?.data?.message || `Failed to ${action} user`);
    }
  };

  if (loading) return <p>Loading pending users...</p>;
  if (users.length === 0) return <p>No pending users</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Pending Users</h2>
      <ul>
        {users.map(user => (
          <li key={user._id} style={{ marginBottom: "1rem" }}>
            <strong>{user.name}- {user.phone}</strong> ({user.email}) - {user.status}
            <br />
            <button
              style={{ marginRight: "1rem" }}
              onClick={() => handleAction(user._id, "approve")}
            >
              Approve
            </button>
            <button onClick={() => handleAction(user._id, "reject")}>
              Reject
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminPendingUsers;
