import { useState } from "react";
import api from "./Api";
import notify from "../Components/Notify";

export default function useSubmitRequirements() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submitRequirements = async (fullName, email, companyName, jobTitle, phoneNumber, specialty, service, details, description) => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.post("/requirement/submit", {
        fullName,
        email,
        companyName,
        jobTitle,
        phoneNumber,
        specialty,
        service,
        description,
        details
      });

      notify("success", "Staff Requirement have been sent to Kaystaff");

    } catch (err) {
      setError(err.response?.data?.error || "Failed to submit");
      notify("error", err.response?.data?.error || "Failed to submit")
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { submitRequirements, loading, error};
}
