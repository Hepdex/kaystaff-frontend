import { useState, useEffect } from "react";
import api from "./Api";

export default function useGetAllContacts() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await api.get("/admin/messages", {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
        setCandidates(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load candidates");
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, []);

  return { candidates, loading, error };
}
