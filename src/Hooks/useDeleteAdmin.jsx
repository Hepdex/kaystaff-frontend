import { useState } from "react";
import api from "./Api";
import notify from "../Components/Notify";

export default function useDeleteAdmin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
 
  const adminDelete = async (id) => {
    setLoading(true);
    setError(null);
   
    try {
      const token = localStorage.getItem("token");
      const response = await api.delete(`/admin/remove/${id}`, 
        {
           headers: {
             Authorization: `Bearer ${token}`,
          }
      });
     notify("success", "Admin successfully deleted");

    } catch (err) {
      setError(err.response?.data?.error || "Failed to delete admin");
      notify("error", err.response?.data?.error || "Failed to delete admin");
      return null;
      
    } finally {
      setLoading(false);
    }
  };

  return {adminDelete, loading, error, setLoading, setError};
}
