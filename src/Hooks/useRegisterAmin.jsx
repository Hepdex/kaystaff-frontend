import { useState } from "react";
import api from "./Api";
import notify from "../Components/Notify";

export default function useRegisterAdmin() {
  const [loading2, setLoading2] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);


  const addAdmin = async (email,firstName, lastName, password) => {
    setLoading2(true);
    setError(null);
    setSuccess(null);
    
    try {
      const token = localStorage.getItem("token");
      const response = await api.post("/admin/register", 
        {email, firstName, lastName, password},
        {
           headers: {
             Authorization: `Bearer ${token}`,
          }
      });

     setSuccess(response.data.message);
     notify("success", "Admin have been registered");

    } catch (err) {
      setError(err.response?.data?.error || "Failed to register admin");
      notify("error", err.response?.data?.error || "Failed to register admin");
      console.log(err.response?.data?.error || "Failed to register admin");
      return null;
      
    } finally {
      setLoading2(false);
    }
  };

  return {addAdmin, loading2, setLoading2, error, success};
}
