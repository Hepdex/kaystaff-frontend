import styles from "../Styles/DashJobs.module.css";
import { FiSearch, FiFilter, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useGetApplicants from "../Hooks/useGetApplicants";
import ApplicationDropdown from "./ApplicationDropdown";
import { useState } from "react";
import CandidateModal from "../Components/CandidateModal";


export default function DashboardApplications() {
  
    const {applicants , loading} = useGetApplicants();
    const [show, setShow] = useState(false);
    const [info, setInfo] = useState({});
    const [isOpen, setIsOpen] = useState(false);

    console.log(applicants);
  
    const handleMessage = (id) => {
      setShow(true);
      setInfo(id);
    };

    const handleShowCandidate = (info) => {
      setInfo(info);
      setIsOpen(true);
    }

    if(loading){
        return <div>Loading..</div>
    }

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Applications</h1>
          <p className={styles.subtitle}>View all Candidates Applications.</p>
        </div>
        <p className={styles.breadcrumb}>
          Home <span>&gt;</span> Applications
        </p>
      </div>


      {/* Filter Buttons */}
      <div className={styles.filterBar}>
        <div className={styles.filterTabs}>
          <button className={`${styles.tab} ${styles.active}`}>All Aplications ({applicants.length})</button>
        </div>
      
      </div>

     
      {/* <div className={styles.searchFilter}>
        <div className={styles.searchBox}>
          <FiSearch size={18} />
          <input type="text" placeholder="Search" />
        </div>
        <button className={styles.filterBtn}>
          <FiFilter size={18} /> Filter
        </button>
      </div> */}


      {/* Jobs Table */}
      <div className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <span>FIRST NAME</span>
          <span>LAST NAME</span>
           <span>EMAIL</span>
          <span>PHONE NUMBER</span>
          <span>STATUS</span>
        </div>


       {show ?  <ApplicationDropdown setShowDropdown={() => setShow(false)} /> : null}

        {isOpen ?     <CandidateModal isOpen={isOpen} 
      onClose={() => setIsOpen(false)}
      candidate={info.Candidate}/> : null}

        {applicants.map((message, idx) => (
          <div key={idx}>
            <div className={styles.tableRow} onClick={() => handleShowCandidate(message)}>
              <div className={styles.jobInfo}>
              <p className={styles.jobTitle}>{message.Candidate.firstName}</p>
              <p className={styles.jobMeta}>
                {message.Candidate.location} • {message.Candidate.role}
              </p>
            </div>

            <div className={styles.jobStatus}>
              <span className={styles.jobTitle}>{message.Candidate.lastName}</span> 
            </div>

            <div className={styles.jobApps}>{message.Candidate.email}</div>
            <div className={styles.jobDept}>{message.Candidate.phoneNumber}</div>
            <div className={styles.jobStatus}>
                <span className={styles.dot}></span> {message.Candidate.availability ? "Available" : "Un Available"}
            </div>
            </div>
           
            <div className={styles.more} onClick={() => handleMessage(message)}>⋯</div>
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
    </div>
  );
}
