import { useState } from "react";
import api from "./Api";
import notify from "../Components/Notify";

export default function useShortlistCandidates() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const shortListCandidates = async (candidateID, id, status) => {
    setLoading(true);
    setError(null);

    try {
    const token = localStorage.getItem("token");
      const response = await api.post("/admin/application/shortlist", {
        candidateID,
        id,
        status
      }, {
         headers: {
             Authorization: `Bearer ${token}`,
          }
      });
      notify("success", "Candidate shortlisted successfully");

    } catch (err) {
      setError(err.response?.data?.error || "Failed to shortlist candidate");
      notify("error", err.response?.data?.error || "Failed to shortlist candidate");
    } finally {
      setLoading(false);
    }
  };

  return { shortListCandidates, loading, error };
}
