import { useState } from "react";
import api from "./Api";
import notify from "../Components/Notify";

export default function useReadMessages() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const readMessage = async (id) => {
    setLoading(true);
    setError(null);

    const status = "read";
    const token = localStorage.getItem("token");
    
    try {
      const response = await api.post(`/admin/message/${id}`, {
        status,
      },{
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(response.data);
      
      return "success";
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    console.log(err.response?.data?.error || "Login failed");
      notify("error", err.response?.data?.error || "Login failed");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { readMessage, loading, error };
}
