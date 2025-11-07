import { useState, useEffect, useCallback } from "react";
import api from "./Api";

export default function useGetAllAdmin() {
  const [adminRoles, setAdminRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

const fetchAdmins = useCallback(async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await api.get("/admin/roles", {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
        setAdminRoles(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load admins");
        console.log(err.response?.data?.message || "Failed to load admins")
      } finally {
        setLoading(false);
      }
  }, []);


  useEffect(() => {
    fetchAdmins();
  }, [])


    const refreshAdmins = () => {
      fetchAdmins();
    };
  

  return { adminRoles, refreshAdmins, loading, setLoading, error };
}
