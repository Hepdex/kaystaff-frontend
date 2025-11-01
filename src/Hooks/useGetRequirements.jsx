import { useState, useEffect } from "react";
import api from "./Api";

export default function useRequirements() {
  const [requirements, setRequirements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getRequirements = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await api.get("/admin/requirements", {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
     
        setRequirements(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load candidates");
      } finally {
        setLoading(false);
      }
    };

    getRequirements();
  }, []);

  return { requirements, loading, error };
}
