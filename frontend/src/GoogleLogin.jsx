import { GoogleLogin } from "@react-oauth/google";
import { googleAuth } from "./api";
import { useNavigate } from "react-router-dom";

const GoogleLoginComponent = () => {
  const navigate = useNavigate();

  const responseGoogle = async (res) => {
    try {
      
      const result = await googleAuth({
        credential: res.credential,
      });

      const { token, user } = result.data;

      localStorage.setItem(
        "user-info",
        JSON.stringify({
          email: user.email,
          name: user.name,
          image: user.image,
          token,
        })
      );

      navigate("/dashboard");
    } catch (err) {
      console.log("Error while Google Login...", err);
    }
  };

  return (
    <GoogleLogin
      onSuccess={responseGoogle}
      onError={() => console.log("Google Login Failed")}
    />
  );
};

export default GoogleLoginComponent;
