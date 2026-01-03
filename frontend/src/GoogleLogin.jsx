import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const GoogleLoginComponent = ({ setUser, setToken, setIsAuthenticated }) => {
  const navigate = useNavigate();

  const responseGoogle = async (response) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth/google`,
        { credential: response.credential }
      );

      const user = res.data.user;
      setUser(user);
      setToken(res.data.token);
      setIsAuthenticated(true);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(user));

      // Immediate redirect based on status/role
      if (!user.phone) navigate("/waiting-approval");
      else if (user.status === "pending") navigate("/waiting-approval");
      else if (user.status === "rejected") navigate("/login");
      else if (user.role === "admin") navigate("/admin");
      else navigate("/dashboard");

    } catch (err) {
      console.error("Error while Google Login...", err);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Login with Google</h2>
      <GoogleLogin
        onSuccess={responseGoogle}
        onError={() => console.log("Login Failed")}
      />
    </div>
  );
};

export default GoogleLoginComponent;
