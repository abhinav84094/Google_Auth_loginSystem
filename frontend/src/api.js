import axios from "axios";

export const googleAuth = (data) => {
  return axios.post("http://localhost:5000/api/auth/google", data);
};
