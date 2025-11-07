import { useState, useEffect, useCallback } from "react";
import api from "./Api";

export default function useGetApplicants() {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getAplicants = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await api.get("/admin/applicants", {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
        setApplicants(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load candidates");
      } finally {
        setLoading(false);
      }
    };

    getAplicants();
  }, []);



  const getAplicants = useCallback(async () => {
       const getAplicants = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await api.get("/admin/applicants", {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
        setApplicants(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load candidates");
      } finally {
        setLoading(false);
      }
    };

    getAplicants();
  }, []);


  
  useEffect(() => {
    getAplicants();
  }, [])


   const refreshApplicants = () => {
      getAplicants();
    };
  


  return { applicants, refreshApplicants, setApplicants, loading, error };
}
