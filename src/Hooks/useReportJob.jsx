import { useState } from "react";
import api from "./Api";
import notify from "../Components/Notify";

export default function useReportJob() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const reportJob = async (candidateID, reason) => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.post(`/candidates/flag-job/${candidateID}`, {
        candidateID,
        reason,
      });

      console.log(response.data);

      notify("success", response.data.message);
      
      return "success";
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
      notify("error", err.response?.data?.error || "Login failed");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { reportJob, loading, error };
}
