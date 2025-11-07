import { useState, useEffect } from "react";
import api from "./Api";

export default function useGetJobSearch() {
  const [jobSearch, setJobSearch] = useState([]);
  const [loading2, setLoading2] = useState(true);
  const [error, setError] = useState(null);

 
    const fetchJobSearch = async (searchCountry, searchJobTitle) => {
      try {
        const token = localStorage.getItem("token");
        const response = await api.get(`/jobs?country=${searchCountry}&jobTitle=${searchJobTitle}`, {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
        setJobSearch(response.data); 
        console.log(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load Jobs");
      } finally {
        setLoading2(false);
      }
    };

  return { fetchJobSearch, jobSearch, loading2, error };
}
