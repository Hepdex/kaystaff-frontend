import { useState, useEffect, useCallback } from "react";
import api from "./Api";

export default function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

    const fetchJob = useCallback(async () => {
      try {

        const token = localStorage.getItem("token");
        const response = await api.get("/admin/jobs", {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
        setJobs(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load jobs");
      } finally {
        setLoading(false);
      }
  }, []);



  useEffect(() => {
    fetchJob();
  }, [])

  const refreshJob = () => {
    fetchJob();
  };

  return { jobs, loading, setLoading, setJobs, error, refreshJob, setJobs };
}
