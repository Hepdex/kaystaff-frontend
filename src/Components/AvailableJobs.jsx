import useJobs from "../Hooks/useGetAlllJobs";
import styles from "../Styles/RemoteJobs.module.css";
import JobsCard from "./JobsCard";

export default function AvailableJobs() {
  const { jobs, loading} = useJobs();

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
    <div className={styles.mainAvailableBox}>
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
    </div>
    </div>
  );
}