import { useState, useEffect } from "react";
import api from "./Api";

export default function useAdminInfo() {
  const [admin, setAdminInfo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getAdminInfo = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await api.get("/admin/auth/status", {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
     
        setAdminInfo(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load admin status");
      } finally {
        setLoading(false);
      }
    };

    getAdminInfo();
  }, []);

  return { admin, loading, error };
}
