import styles from "../Styles/DashJobs.module.css";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useJobs from "../Hooks/useJobsAdmin";
import JobDate from "./DateHandler";
import DropdownModal from "./DropdownModal";
import DeleteModal from "./DeleteModal";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Hooks/Api";
import notify from "../Components/Notify";
import { ToastContainer } from "react-toastify";
import Preloader from "../Components/Preloader";


export default function DashboardShowJobs() {

    const navigate =  useNavigate();
    const { jobs, loading, error, refreshJob} = useJobs();
    const [showDropdown, setShowDropdown] = useState(false);
    const [jobInfo, setJobInfo] = useState({});
    const [isOpen, setIsOpen] = useState(false);
    const [isToggled, setIsToggled] = useState(false);
    const [loading2, setLoading2] = useState(false);

     useEffect(() => {
      refreshJob();
      }, [isToggled])

  
    const handleShowDropdown = () => {
        setShowDropdown(false);
      }
  
      const handleShowDropDown2 = (info) => {
        setShowDropdown(true);
        setJobInfo(info);
      };
  
      const goToJobDetails = (id) => {
        navigate(`/dashboard/job-detail/${id}`)
      }

      const toggleJobActive = async (id) => {

      const jobID = id;

        try {
              const token = localStorage.getItem("token");
              const response = await api.post(`/admin/job/toggle`, 
                {
                jobID
                }, 
                {
                    headers: {
              Authorization: `Bearer ${token}`,
            },
              });

              setIsToggled(!isToggled);

              if(response.data.active){
                notify("success", "Job successfully opened")
              }
              else {
                 notify("success", "Job successfully closed");
              }
            
            } catch (err) {
              setError(err.response?.data?.message || "Failed to load candidates");
            } finally {
          
            }
    };


    const deleteJobs = async (id) => {
        setLoading2(true);
        try {
              const token = localStorage.getItem("token");
              const response = await api.delete(`/admin/jobs/${id}`, {
                    headers: {
                  Authorization: `Bearer ${token}`,
                }
              });

              setLoading2(false);
              setIsToggled(!isToggled);
              notify("success", "Job Deleted");
            
            } catch (err) {
              setError(err.response?.data?.message || "Failed to deleteJobs");
            } finally {
               setLoading2(false);
               setIsOpen(false);
            }
    };

    
    if(loading){
        return <div>Loading..</div>
    }

  return (
    <div className={styles.container}>
    

      {/* Jobs Table */}
      <div className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <span>JOBS</span>
          <span>STATUS</span>
          <span>APPLICATIONS</span>
          <span>DEPARTMENT</span>
          <span>CREATED ON</span>
          <span></span>
        </div>

         {showDropdown ? <DropdownModal 
         setShowDropdown={handleShowDropdown} 
         setIsOpen={() => setIsOpen(true)}
         viewJob={() => goToJobDetails(jobInfo.id)} 
         toggleJobActive={() => toggleJobActive(jobInfo.id)}
         active={jobInfo}
         editJob={() => navigate(`/dashboard/edit-job/${jobInfo.id}`)}
         /> : null}


        <DeleteModal type="delete this job" 
          isOpen={isOpen} 
          onClose={() => setIsOpen(false)}
          deleteCandidates={() => deleteJobs(jobInfo.id)}
         />

        {jobs.map((job, idx) => (
          <div key={idx} >
            <div className={styles.tableRow} onClick={() => goToJobDetails(job.id)}>
                 <div className={styles.jobInfo}>
                  <p className={styles.jobTitle}>{job.jobTitle}</p>
                  <p className={styles.jobMeta}>
                    {job.country} • {job.jobType}
                  </p>
                </div>

                <div className={styles.jobStatus}>
                    <span className={styles.dot}></span> {job.active ? "Open" : "Closed" }
                  </div>

                  <div className={styles.jobApps}>{job._count.Applications}</div>
                  <div className={styles.jobDept}>{job.department}</div>
                  <div className={styles.jobDate}>{job.date} <JobDate isoDate={job.createdAt} /></div>
            </div>
            <div className={styles.more} onClick={() => handleShowDropDown2(job)}>⋯</div>
          </div>
        ))}

        {/* <div className={styles.tableFooter}>
          <p>Showing 1 - 2 of 2 records</p>
          <div className={styles.pagination}>
            <button className={styles.pageBtn}>
              <FiChevronLeft /> Prev
            </button>
            <button className={styles.pageBtn}>
              Next <FiChevronRight />
            </button>
          </div>
        </div> */}
      </div>

      <ToastContainer />
      {loading2 ? <Preloader bgColor="#ffffff86" /> : null}
    </div>
  );
}
