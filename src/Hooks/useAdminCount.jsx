import { useState, useEffect } from "react";
import api from "./Api";

export default function useAdmin() {
  const [admin, setAdmin] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getAdmin = async () => {
    try {
      setLoading(true);
      setError(null);

    const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No authentication token found.");
      }


      const response = await api.get("/admin/counts", {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setAdmin(response.data); // assuming your API returns an array
    } catch (err) {
      setError(err.response?.data?.error || "Failed to get admin");
    } finally {
      setLoading(false);
    }
  };

  // Fetch jobs on mount
  useEffect(() => {
    getAdmin();
  }, []);

  return { admin, loading, error, refetch: getAdmin };
}
