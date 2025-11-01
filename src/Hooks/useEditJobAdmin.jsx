import { useState, useEffect, useCallback } from "react";
import api from "./Api";
import notify from "../Components/Notify";

export default function useEditJobAdmin(id) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

    const editJob = useCallback(async (jobTitle, jobType, department, country, currency, startTime, endTime, description,requirements, paymentInterval, minSalary, maxSalary, timeZone) => {
        setLoading(true);
      
        try {
        const token = localStorage.getItem("token");
        const response = await api.put(`/admin/jobs/${id}`, 
             {jobTitle, jobType, department, country, currency, startTime, endTime, description,requirements, paymentInterval, minSalary, maxSalary, timeZone},
            {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      });
        setJobs(response.data);
        setLoading(false);
        notify("success", "Job successfully edited");
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load jobs");
      } finally {
        setLoading(false);
      }
  }, []);



  return { editJob, loading, error,setLoading, setError};
}
