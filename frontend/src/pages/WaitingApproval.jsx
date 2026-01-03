// WaitingApproval.jsx
import React, { useState } from "react";
import axios from "axios";

const WaitingApproval = ({ user, token, setUser }) => {
  const [phone, setPhone] = useState(user?.phone || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user) return <p>Loading user info...</p>;

  const handleSubmit = async () => {
    // Validate 10-digit phone number
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/user/phone`,
        { phone },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update user in state and localStorage
      const updatedUser = { ...user, phone };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);

      setError(""); // clear error
      alert("Phone number submitted successfully. Wait for admin approval.");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // If user has not submitted phone → show input
  if (!user.phone) {
    return (
      <div style={{ padding: "2rem" }}>
        <h2>Please enter your phone number for verification</h2>
        <input
          type="text"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Submitting..." : "Submit Phone"}
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    );
  }

  // If phone is submitted → pending approval
  return (
    <div style={{ padding: "2rem" }}>
      <h2>Your account is pending admin approval</h2>
      <p>Admin will review your details soon.</p>
      <p>
        Phone number submitted: <strong>{user.phone}</strong>
      </p>
    </div>
  );
};

export default WaitingApproval;
