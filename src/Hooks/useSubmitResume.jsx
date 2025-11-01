import { useState } from "react";
import api from "./Api";
import notify from "../Components/Notify";

export default function useSubmitResume() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const submitResume = async (formData) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await api.post("/candidates/apply-job", formData, {
           headers: {
            "Content-Type": "multipart/form-data"
          },
      });
      
     setSuccess(response.data.message);
     notify("success", response.data.message);

    } catch (err) {
      setError(err.response?.data?.error || "Failed to submit");
      notify("error", err.response?.data?.error || "Failed to submit");
      return null;
      
    } finally {
      setLoading(false);
    }
  };

  return {submitResume, loading, error, success};
}
