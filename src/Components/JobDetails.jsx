import styles from "../Styles/JobDetails.module.css";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../Hooks/Api";
import JobDate from "./DateHandler";
import { convertCurrency } from "../utilities/ConvertCurrency";
import Preloader from "./Preloader";
import { timeAgo } from "../utilities/ConvertCurrency";
import ReportModal from "./ReportModal";
import DOMPurify from "dompurify";

const JobDetails = () => {

  const {id} = useParams();
  const navigate = useNavigate();

  const [jobDetails, setJobDetails] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const getJobDetails = async () => {
            try {
              const response = await api.get(`/jobs/${id}`);
              setJobDetails(response.data);
              setLoading(false);
            } catch (err) {
              setError(err.response?.data?.message || "Failed to load candidates");
            } finally {
              setLoading(false);
            }
        };
        getJobDetails();

        window.scrollTo(0,0);
    }, [])

    if(loading){
      return <Preloader bgColor="#fff" />
    }
    
  return (
    <main className={styles.container}>

      {/* LEFT COLUMN */}
      <section className={styles.content}>
        <header className={styles.header}>
          <h1 className={styles.title}>{jobDetails.jobTitle}</h1>
          <p className={styles.posted}>{timeAgo(jobDetails.createdAt)}</p>

          <div className={styles.tags}>
            <span>{jobDetails.jobType}</span>
            <span>{jobDetails.department}</span>
            <span>{jobDetails.country}</span>
          </div>
        </header>

        <article className={styles.description}>
         <h3 className={styles.aboutH3}>About Role</h3>
          <p>
            {jobDetails.aboutRole.description}
          </p>

          <h3 className={styles.aboutH3}>Requirements</h3>
          
         
         <div
         className={styles.jobDescription }
          dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(jobDetails.aboutRole.requirements),
        }}>
                
         </div>
            
          
        </article>
      </section>

      {/* RIGHT COLUMN */}
      <aside className={styles.sidebar}>
    
        <div className={styles.details}>
          <p className={styles.detailsHeader}>
            <strong><span>Location:</span></strong> {jobDetails.country}
          </p>
          <p className={styles.detailsHeader}>
            <strong><span>Timezone:</span></strong> {jobDetails.timeZone}
          </p>
          <p className={styles.detailsHeader}>
            <strong><span>Department:</span></strong> {jobDetails.department}
          </p>
          <p className={styles.detailsHeader}>
            <strong><span>Job type:</span></strong> {jobDetails.jobType}
          </p>
          <p className={styles.detailsHeader}>
            <strong><span>Pay:</span></strong> {convertCurrency(jobDetails.minSalary, jobDetails.currency)} - {convertCurrency(jobDetails.maxSalary, jobDetails.currency)} {jobDetails.currency}/{jobDetails.paymentInterval}
          </p>
          <p className={styles.detailsHeader}>
            <strong><span>Published on:</span></strong> {<JobDate isoDate={jobDetails.createdAt} />}
          </p>
        </div>

        <div className={styles.actions}>
          <button className={styles.applyBtn} onClick={() => navigate(`/apply-job/${id}`)}>Apply</button>
          <button className={styles.reportBtn} onClick={() => setIsOpen(true)}>Report job</button>
        </div>
        
      </aside>

      <ReportModal isOpen={isOpen} onClose={setIsOpen} id={id} />
    </main>
  );
};

export default JobDetails;
