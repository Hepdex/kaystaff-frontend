import { useState, useEffect, useCallback } from "react";
import api from "./Api";

export default function useGetMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getMessages = useCallback(async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await api.get("/admin/messages", {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
     
        setMessages(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load candidates");
      } finally {
        setLoading(false);
      }
  
  }, []);


  useEffect(() => {
   getMessages();
  }, []);


    const refreshMessages = () => {
      getMessages();
    };
  

  return { messages, refreshMessages, loading, error };
}
