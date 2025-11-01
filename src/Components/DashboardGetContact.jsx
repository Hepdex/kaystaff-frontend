import styles from "../Styles/DashJobs.module.css";
import { FiSearch, FiFilter, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import useGetCandidates from "../Hooks/useGetAllCandidates";
import JobDate from "./DateHandler";

export default function DashboardCandidates() {
   const {candidates, loading, error} = useGetCandidates();
  

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Contact Messages</h1>
          <p className={styles.subtitle}>View all contact messages sent from admin.</p>
        </div>
        <p className={styles.breadcrumb}>
          Home <span>&gt;</span> Messages
        </p>
      </div>

      {/* Filter Buttons */}
      <div className={styles.filterBar}>
        <div className={styles.filterTabs}>
          <button className={`${styles.tab} ${styles.active}`}>All Messages ({candidates ? candidates.length : 0})</button>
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

        {candidates.map((job, idx) => (
          <div key={idx} className={styles.tableRow}>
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
        
            <div className={styles.more}>⋯</div>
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
