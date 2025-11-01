import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./Api";
import notify from "../Components/Notify";

export default function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  const login = async (email, password) => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      // Example: if the API returns a token + user data
      const { token, user } = response.data;

      // Save token locally
      localStorage.setItem("token", token);


      // Store user in state
      setUser(user);
    
      // go to dashboard
      navigate("/dashboard");

      return user;
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
      notify("error", err.response?.data?.error || "Login failed");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error, user };
}
