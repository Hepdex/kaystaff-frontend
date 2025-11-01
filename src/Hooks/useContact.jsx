import { useState } from "react";
import api from "./Api";
import notify from "../Components/Notify";

export default function useContactUs() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const contactUs = async (fullName, email, companyName, phoneNumber, message, iam, location) => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.post("/contact/message", {
        fullName,
        email,
        companyName,
        phoneNumber,
        message,
        iam,
        location
      });

      notify("success", "Your Message was sent to Kaystaff");

    } catch (err) {
      setError(err.response?.data?.error || "Failed to submit");
      console.log(err.response?.data?.error)
      notify("error", err.response?.data?.error || "Failed to submit")
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { contactUs, loading, error};
}
