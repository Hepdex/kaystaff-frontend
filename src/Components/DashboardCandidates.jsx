import styles from "../Styles/DashJobs.module.css";
import { FiSearch, FiFilter, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useGetCandidates from "../Hooks/useGetAllCandidates";
import JobDate from "./DateHandler";
import CandidateDropdown from "./CandidateDropDown";
import { useState , useEffect} from "react";
import CandidateModal from "./CandidateModal";
import DeleteModal from "../Components/DeleteModal";
import Preloader from "./Preloader";
import notify from "./Notify";
import api from "../Hooks/Api";


export default function DashboardCandidates() {
   const {candidates, loading, error, refreshCandidate} = useGetCandidates();
   const [showDropdown, setShowDropdown] = useState(false);
   const [candidateInfo, setCandidateInfo] = useState(false);
   const [isOpen, setIsOpen] = useState(false);
   const [isdel, setisDel] = useState(false);
   const [loading2, setLoading2] = useState(false);
   const [isToggled, setIsToggled] = useState(false);
   
  
      useEffect(() => {
       refreshCandidate();
      }, [isToggled])
    

   const handleDropdown = (id) => {
    setCandidateInfo(id);
    setShowDropdown(true);
   };

   const handleDropdown2 = (info) => {
    setCandidateInfo(info);
    setIsOpen(true);
   }
 
   const deleteCandidate = async (info) => {

    const id = info.id;

    setLoading2(true);

        try {
              const token = localStorage.getItem("token");
              const response = await api.delete(`/admin/users/${id}`, {
                    headers: {
                  Authorization: `Bearer ${token}`,
                }
              });

              setLoading2(false);
              setIsToggled(!isToggled);

              notify("success", "Candidate deleted sucessfully")
           
            
            } catch (err) {
              // setError(err.response?.data?.message || "Failed to Candidates");
              console.log(err.response?.data?.message || "Failed to Candidates")

            } finally {
               setLoading2(false);
               setIsOpen(false);
               setisDel(false);
            }
   }


  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Candidates</h1>
          <p className={styles.subtitle}>View all candidates are available on the platform</p>
        </div>
        <p className={styles.breadcrumb}>
          Home <span>&gt;</span> Candidates
        </p>
      </div>

      {/* Filter Buttons */}
      <div className={styles.filterBar}>
        <div className={styles.filterTabs}>
          <button className={`${styles.tab} ${styles.active}`}>All Candidates ({candidates ? candidates.length : 0})</button>
        </div>
      </div>

      {/* Search + Filter */}
      <div className={styles.searchFilter}>
        <div className={styles.searchBox}>
          <FiSearch size={18} />
          <input type="text" placeholder="Search" />
        </div>
        <button className={styles.filterBtn}>
          <FiFilter size={18} /> Filter
        </button>
      </div>

      {/* Jobs Table */}
      <div className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <span>Full Name</span>
          <span>Status</span>
          <span>Email address</span>
          <span>Phone Number</span>
          <span>Created on</span>
        </div>


      {showDropdown ?  <CandidateDropdown 
      setShowDropdown={() => setShowDropdown(false)} 
      viewC={() =>  handleDropdown2(candidateInfo)}
       delCandidate={() => setisDel(true)}
      
      /> : null}
      
      {isOpen ? <CandidateModal 
      isOpen={isOpen} 
      onClose={() => setIsOpen(false)}
      candidate={candidateInfo}
       /> 
      : null}


      {isdel ? <DeleteModal isOpen={isdel}
       onClose={() => setisDel(false)}
       deleteCandidates={() => deleteCandidate(candidateInfo)}
       type="delete this Candidate" /> : null}
      
       
        {candidates.map((job, idx) => (
          <div key={idx}>
            <div className={styles.tableRow} onClick={() => handleDropdown2(job)}> 
                <div className={styles.jobInfo}>
              <p className={styles.jobTitle}>{job.firstName} {job.lastName}</p>
              <p className={styles.jobMeta}>
                {job.role} • {job.location}
              </p>
            </div>

            <div className={styles.jobStatus}>
              <span className={styles.dot}></span> {job.availability ? "Available" : "Un Available"}
            </div>

            <div className={styles.jobApps}>{job.email}</div>
            <div className={styles.jobDept}>{job.phoneNumber}</div>
            <div className={styles.jobDate}><JobDate isoDate={job.createdAt}  /></div>
            </div>
        
            <div className={styles.more} onClick={() => handleDropdown(job)}>⋯</div>
          </div>
        ))}

        <div className={styles.tableFooter}>
          <p>Showing 1 - 2 of 2 records</p>
          <div className={styles.pagination}>
            <button className={styles.pageBtn}>
              <FiChevronLeft /> Prev
            </button>
            <button className={styles.pageBtn}>
              Next <FiChevronRight />
            </button>
          </div>
        </div>
      </div>

     {loading2 ?  <Preloader bgColor="#ffffff86" /> : null}
    </div>
  );
}
