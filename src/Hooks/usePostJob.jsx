import { useState } from "react";
import api from "./Api";
import notify from "../Components/Notify";
import { useNavigate } from "react-router-dom";

export default function usePostJob() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const navigate = useNavigate();

  const postJob = async (jobTitle, jobType, department, country, currency, startTime, endTime, description, requirements, paymentInterval, minSalary, maxSalary, timeZone) => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    
    try {
      const token = localStorage.getItem("token");
      const response = await api.post("/admin/post-job", 
        {jobTitle, jobType, department, country, currency, startTime, endTime, description,requirements, paymentInterval, minSalary, maxSalary, timeZone},
        {
           headers: {
             Authorization: `Bearer ${token}`,
          }
      });

     setSuccess(response.data.message);
     notify("success", "Job has been Posted");

      setTimeout(() => {
          navigate("/dashboard/jobs")
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.error || "Failed to Post job");
      notify("error", err.response?.data?.error || "Failed to Post job");
      console.log(err.response?.data?.error || "Failed to Post job");
      return null;
      
    } finally {
      setLoading(false);
    }
  };

  return {postJob, loading, error,setLoading, setError, success};
}
