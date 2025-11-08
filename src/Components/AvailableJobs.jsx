import styles from "../Styles/RemoteJobs.module.css";
import JobsCard from "./JobsCard";
import { BsBox } from "react-icons/bs";
import { FiRefreshCcw } from "react-icons/fi";


export default function AvailableJobs({jobs, loading, pageCount, nextPagination, backPagination}) {

  if (loading) {
    return (
      <div className={styles.shimmerWrapper}>
        {[...Array(3)].map((_, i) => (
          <div key={i} className={`${styles.shimmer} ${styles.shimmerCard}`}></div>
        ))}
      </div>
    );
  }

  return (
    <div>

    <h2 className={styles.availableBoxText}>Available Jobs</h2>


    {jobs.length > 0 ? <div className={styles.mainAvailableBox}>
      {jobs.map((job) => {
        if(job.active != false){
            return <JobsCard 
        key={job.id}
        id={job.id} 
        title={job.jobTitle} 
        description={job.aboutRole.description}
        requirements={job.aboutRole.requirements}
        minPrice={job.minSalary}
        maxPrice={job.maxSalary}
        currency={job.currency}
    
        />
        }
        
      
      })}
    </div> :  <div className={styles.errorBox}> 
          <BsBox fontSize={80} />
          <p>No Jobs Results</p>
          <button onClick={() => window.location.reload()}> <FiRefreshCcw /> Refresh jobs</button>
        </div>}
    

      {jobs.length >= 20 ?  <div className={styles.paginationBtns}>
        <span>Showing {pageCount} - {jobs.length} of {jobs.length} records</span>
        <button onClick={backPagination}>Back</button>
        <button onClick={nextPagination}>Next</button>
    </div> : null}
    </div>
  );
}