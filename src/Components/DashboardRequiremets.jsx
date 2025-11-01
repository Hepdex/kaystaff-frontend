import styles from "../Styles/DashJobs.module.css";
import { FiSearch, FiFilter, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import useRequirements from "../Hooks/useGetRequirements";
import RequirementsDropdown from "./RequirementDropdown";
import { useState } from "react";
import RequirementsModal from "./RequirementsModal";

export default function DashboardRequirements() {
    
    const navigate = useNavigate();
    const { requirements, loading} = useRequirements();
    const [show, setShow] = useState(false);
    const [info, setInfo] = useState({});
    const [isOpen, setIsOpen] = useState(false);

    const handleShow = (id) => {
      setShow(true);
      setInfo(id);
    };

    const handleOpenModal = (info) => {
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
          <h1 className={styles.title}>Staffing Requirements</h1>
          <p className={styles.subtitle}>View all staffing Requirements messages</p>
        </div>
        <p className={styles.breadcrumb}>
          Home <span>&gt;</span> Requirements
        </p>
      </div>


      {/* Filter Buttons */}
      <div className={styles.filterBar}>
        <div className={styles.filterTabs}>
          <button className={`${styles.tab} ${styles.active}`}>All Requirements ({requirements.length})</button>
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
          <span>FULL NAME</span>
          <span>EMAIL</span>
            <span>PHONE NUMBER</span>
          <span>COMPANY</span>
          <span>SERVICE</span>
        </div>
        

       {show ?  <RequirementsDropdown setShowDropdown={() => setShow(false)} /> : null}

          {isOpen ? <RequirementsModal 
          isOpen={isOpen} 
          onClose={() => setIsOpen(false)}
          candidate={info}
          /> 
          : null}

        {requirements.map((message, idx) => (
          <div key={idx}>
            <div className={styles.tableRow} onClick={() => handleOpenModal(message)}>
                <div className={styles.jobInfo}>
              <p className={styles.jobTitle}>{message.fullName}</p>
              <p className={styles.jobMeta}>
                {message.companyName} • 
              </p>
            </div>

            <div className={styles.jobStatus}>
              <span></span> {message.email}
            </div>

            <div className={styles.jobApps}>{message.phoneNumber}</div>
            <div className={styles.jobDept}>{message.companyName}</div>
            <div className={styles.jobDept}>{message.service}</div>
            </div>
           
            <div className={styles.more} onClick={() => handleShow(message)}>⋯</div>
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
