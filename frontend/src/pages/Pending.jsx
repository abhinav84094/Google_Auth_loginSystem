import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Pending = ({ token, user }) => {
  const [phone, setPhone] = useState(user.phone || "");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "/api/user/phone",
        { phone },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage(res.data.message);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Your account is pending admin approval</h2>
      <p>Please enter your phone number for verification:</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <button type="submit">Submit Phone</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default Pending; 
