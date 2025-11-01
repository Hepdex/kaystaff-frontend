import { useState, useEffect, useCallback } from "react";
import api from "./Api";

export default function useGetCandidates() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


     const fetchCandidates= useCallback(async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await api.get("/admin/users", {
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
  }, []);


  

  useEffect(() => {
    fetchCandidates();
  }, [])


    const refreshCandidate = () => {
      fetchCandidates();
    };
  

  // useEffect(() => {
  //   const fetchCandidates = async () => {
  //     try {
  //       const token = localStorage.getItem("token");
  //       const response = await api.get("/admin/users", {
  //        headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });
  //       setCandidates(response.data);
  //     } catch (err) {
  //       setError(err.response?.data?.message || "Failed to load candidates");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchCandidates();
  // }, []);

  return { candidates, loading, error, refreshCandidate };
}
