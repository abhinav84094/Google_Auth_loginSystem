import axios from "axios";

export const googleAuth = (data) => {
  return axios.post("http://localhost:3000/auth/google", data);
};
