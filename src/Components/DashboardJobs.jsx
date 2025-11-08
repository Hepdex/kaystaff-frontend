import styles from "../Styles/DashJobs.module.css";
import { FiSearch, FiFilter, FiPlus, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import useJobs from "../Hooks/useJobsAdmin";
import JobDate from "./DateHandler";
import DropdownModal from "./DropdownModal";
import DeleteModal from "./DeleteModal";
import { useState, useEffect } from "react";
import api from "../Hooks/Api";
import notify from "../Components/Notify";
import { ToastContainer } from "react-toastify";
import Preloader from "../Components/Preloader";
import Error from "./Error";
import DashSortDropdown from "./DashSortDropdown";

export default function DashboardJobs() {
    
    const navigate = useNavigate();
    const { jobs, loading, error, refreshJob, setJobs} = useJobs();
    const [showDropdown, setShowDropdown] = useState(false);
    const [jobInfo, setJobInfo] = useState({});
    const [isOpen, setIsOpen] = useState(false);
    const [isToggled, setIsToggled] = useState(false);
    const [loading2, setLoading2] = useState(false);
    const [searchCountry, setSearchCountry]  = useState("");
    const [open, setOpen] = useState(false);
    const [country, setCountry] = useState("");
    const [department, setDepartment] = useState("");

    const [isAll, setIsAll] = useState(true);
    const [isActive, setActive] = useState(false);
    const [notActive, setNotActve] = useState(false);

    function filterActiveJobs(jobs) {
      return jobs.filter(job => job.active);
    }

    function filterInactiveJobs(jobs) {
      return jobs.filter(job => !job.active);
    }

    const activeJobs = filterActiveJobs(jobs);
    const inActivejobs = filterInactiveJobs(jobs);


  useEffect(() => {
   refreshJob();

  }, [isToggled])

    if(loading){
        return <div>Loading..</div>
    }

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
    
    const getAllJobs = () => {
        setJobs(jobs);
        setIsToggled(!isToggled);
        setIsAll(true);
        setActive(false);
        setNotActve(false);
    };


    const getGetOpenJobs = (id) =>{
     setIsAll(false);
     setNotActve(false);
     setNotActve(false);
     setActive(true);
    }

    const getInActiveJobs = () => {
      setIsAll(false);
      setNotActve(false);
      setActive(false);
      setNotActve(true);
    };


    const handleJobSearch = async (value) => {
            try {
            const response = await api.get(`/jobs?country=${searchCountry}&jobTitle=${value}`);
            setJobs(response.data);
            console.log(response.data);
            } catch (err) {
                console.log(err.response?.data?.message || "Failed to load Jobs");
            } finally {
           }
    };

    const handleSearchByCountry = async (e) => {
      e.preventDefault();

          try {
            const response = await api.get(`/jobs?country=${country}&deparment=${department}`);
            setJobs(response.data);
            console.log(response.data);
            } catch (err) {
                console.log(err.response?.data?.message || "Failed to load Jobs");
            } finally {
            
            }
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



  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Jobs</h1>
          <p className={styles.subtitle}>View all Jobs and candidates that applied</p>
        </div>
        <p className={styles.breadcrumb}>
          Home <span>&gt;</span> Jobs
        </p>
      </div>


      {/* Filter Buttons */}
      <div className={styles.filterBar}>
        <div className={styles.filterTabs}>
          <button className={isAll ? `${styles.tab} ${styles.active}` : `${styles.tab}`} onClick={getAllJobs}>All Jobs ({jobs ? jobs.length : 0})</button>
          <button className={isActive ? `${styles.tab} ${styles.active}` : `${styles.tab}`} onClick={getGetOpenJobs}>Open ({activeJobs.length})</button>
          <button className={notActive ? `${styles.tab} ${styles.active}` : `${styles.tab}`} onClick={getInActiveJobs}>Closed ({inActivejobs.length})</button>
         
        </div>
        <button className={styles.addBtn} onClick={() => navigate("/dashboard/post-job")}>
          <FiPlus size={18} /> Add Job
        </button>
      </div>

      {/* Search + Filter */}
      <div className={styles.searchFilter}>
        <div className={styles.searchBox}>
          <FiSearch size={18} />
          <input type="text" placeholder="Search" onChange={(e) => handleJobSearch(e.target.value)} />
        </div>
        <button className={styles.filterBtn} onClick={() => setOpen(!open)}>
          <FiFilter size={18} /> Filter
        
        </button>
          <DashSortDropdown 
          open={open} 
          country={country} 
          department={department}
          setCountry={setCountry}
          setOpen={setOpen}
          setDepartment={setDepartment}
          handleSearchByCountry={handleSearchByCountry}
           />
      </div>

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

     
        {isAll && jobs.length > 0 ? jobs.map((job, idx) => (
          <div key={idx}>
          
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
        )) : jobs.length <= 0 ? <Error msg="No Jobs Result" /> : null}



         {isActive && activeJobs.length > 0 ? activeJobs.map((job, idx) => (
          <div key={idx}>
          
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
        )) : null}


         {notActive ? inActivejobs.map((job, idx) => (
          <div key={idx}>
          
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
        )) : null}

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
