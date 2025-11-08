import { useState } from "react";
import api from "./Api";
import notify from "../Components/Notify";

export default function useDeleteMessages() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
 
  const deleteMessage = async (id) => {
    setLoading(true);
    setError(null);
   
    try {
      const token = localStorage.getItem("token");
      const response = await api.delete(`/admin/message/${id}`, 
        {
           headers: {
             Authorization: `Bearer ${token}`,
          }
      });
     notify("success", "Message successfully deleted");

    } catch (err) {
      setError(err.response?.data?.error || "Failed to delete message");
      notify("error", err.response?.data?.error || "Failed to delete message");
      return null;
      
    } finally {
      setLoading(false);
    }
  };

  return {deleteMessage, loading, error, setLoading, setError};
}
