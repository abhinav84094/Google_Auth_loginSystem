import React, { useState } from "react";

const WaitingApproval = ({ user, token }) => {
  const [phone, setPhone] = useState(user?.phone || "");

  if (!user) return <p>Loading user info...</p>;

  const handleSubmit = () => {
    alert("Thank you! Your phone request has been submitted.");
    // TODO: send phone to backend
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Your account is pending admin approval</h2>
      {user.status === "pending" && (
        <>
          <p>Please enter your phone number for verification:</p>
          <input
            type="text"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button onClick={handleSubmit}>Submit Phone</button>
        </>
      )}
    </div>
  );
};

export default WaitingApproval;
