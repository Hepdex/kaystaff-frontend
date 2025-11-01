import styles from "../Styles/DashJobs.module.css";
import { FiSearch, FiFilter, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import useGetMessages from "../Hooks/useGetMessages";
import MessageDropdown from "./MessageDropdown";
import { useState } from "react";
import MessagesModal from "./MssagesModal";


export default function DashboardMessages() {
    
    const navigate = useNavigate();
    const { messages, loading} = useGetMessages();
    const [show, setShow] = useState(false);
    const [info, setInfo] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const showDropdown = (id) => {
      setShow(true);
      setInfo(id);
    };

    const handleShowMessage = (info) => {
      setIsOpen(true);
      setInfo(info);
    };


    if(loading){
        return <div>Loading..</div>
    }

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Messages</h1>
          <p className={styles.subtitle}>View all messages from contact us page.</p>
        </div>
        <p className={styles.breadcrumb}>
          Home <span>&gt;</span> Messages
        </p>
      </div>


      {/* Filter Buttons */}
      <div className={styles.filterBar}>
        <div className={styles.filterTabs}>
          <button className={`${styles.tab} ${styles.active}`}>All Messages ({messages.length})</button>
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
          <span>STATUS</span>
           <span>EMAIL</span>
          <span>COMPANY</span>
          <span>MESSAGE</span>
        </div>

        {show ? <MessageDropdown setShowDropdown={() => setShow(false)} /> : null}

          
          {isOpen ? <MessagesModal 
          isOpen={isOpen} 
          onClose={() => setIsOpen(false)}
          candidate={info}
          /> 
          : null}

        
        {messages.map((message, idx) => (
          <div key={idx}>
            <div className={styles.tableRow} onClick={() => handleShowMessage(message)}>
              <div className={styles.jobInfo}>
              <p className={styles.jobTitle}>{message.fullName}</p>
              <p className={styles.jobMeta}>
                {message.location} • {message.iam}
              </p>
            </div>

            <div className={styles.jobStatus}>
              <span className={styles.dot}></span> {message.status}
            </div>

            <div className={styles.jobApps}>{message.email}</div>
            <div className={styles.jobDept}>{message.companyName}</div>
            <div className={styles.jobDept}>{message.message}</div>
            </div>
           
            <div className={styles.more} onClick={() => showDropdown(message.id)}>⋯</div>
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
