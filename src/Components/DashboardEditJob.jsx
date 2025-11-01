import { useState, useEffect} from "react";
import styles from "../Styles/AddJob.module.css";
import { FiBriefcase, FiMapPin, FiInfo } from "react-icons/fi";
import { BsCurrencyDollar } from "react-icons/bs";
import CountryList from "../Components/Countries";
import CurrencyList from "../Components/Currencies";
import Preloader from "./Preloader";
import useEditJobAdmin from "../Hooks/useEditJobAdmin";
import { ToastContainer } from "react-toastify";
import JobEditor from "./JobEditor";
import { useParams } from "react-router-dom";
import api from "../Hooks/Api";
import { useNavigate } from "react-router-dom";

export default function DashboardEditJob() {
const {id} = useParams();
  const [jobTitle, setJobTitle] = useState("");
  const [jobType, setJobType] = useState("Full-time");
  const [department, setDepartment] = useState("");
  const [country, setCountry ] = useState("");
  const [currency, setCurrency] = useState("");
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("17:00");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [paymentInterval, setPaymentInterval] = useState("");
  const [minSalary, setMinSalary] = useState("");
  const [maxSalary, setMaxSalary] = useState("");
  const [jobDetails, setJobDetails] = useState();

  const {editJob, loading, error, setLoading, setError} = useEditJobAdmin(id);

  const navigate = useNavigate();


  useEffect(() => {
     const getJobDetails = async () => {
            try {
              const token = localStorage.getItem("token");
              const response = await api.get(`/admin/jobs/${id}`, {
                 headers: {
                  Authorization: `Bearer ${token}`,
                },
              });
              setJobDetails(response.data);
              setLoading(false);
              console.log(response.data)
             
              setJobTitle(response.data.jobTitle);
              setJobType(response.data.jobType);
              setDepartment(response.data.department);
              setCountry(response.data.country);
              setDescription(response.data.aboutRole.description);
              setMinSalary(response.data.minSalary);
              setMaxSalary(response.data.maxSalary);
              setPaymentInterval(response.data.paymentInterval)
            

            } catch (err) {
              setError(err.response?.data?.message || "Failed to load candidates");
            } finally {
              setLoading(false);
            }
        };
        getJobDetails();
  }, [])


  const handlePostJob = async (e) => {
    e.preventDefault();

    const timeZone = e.target.elements.timeZone.value;

    await editJob(jobTitle, jobType, department, country, currency, startTime, endTime, description, requirements, paymentInterval, Number(minSalary), Number(maxSalary), timeZone);

    e.target.reset();


    setTimeout(() => {
        navigate("/dashboard/jobs");
    }, 2000);


    
    
  };

  if(loading){
    <p>Loading...</p>
  }

  return (
    <>
      <form className={styles.container} onSubmit={handlePostJob}>
      <h2 className={styles.title}>Edit job</h2>
      <p className={styles.subtitle}>
        To get started, add a few details to edit job.
      </p>

      {/* Job details */}
      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <FiBriefcase className={styles.icon} />
          <h3>Job details</h3>
        </div>

        <div className={styles.formGroup}>
          <label>Job title</label>
          <input
            type="text"
            placeholder="Job title"
            value={jobTitle}
            required
            onChange={(e) => setJobTitle(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Job type</label>
          <select value={jobType} required onChange={(e) => setJobType(e.target.value)}>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contractor</option>
            <option>Internship</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label>Department</label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          >
            <option value="">Select department</option>
            <option>Media & Marketing</option>
            <option>Engineering</option>
            <option>Finance</option>
            <option>Operations</option>
          </select>
        </div>
      </section>

      {/* Location and working hours */}
      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <FiMapPin className={styles.icon} />
          <h3>Location and working hours</h3>
        </div>

        <div className={styles.formGroup}>
          <label>Location</label>
          <CountryList onSelect={setCountry} />
        </div>

        <div className={styles.timeRow}>
          <div className={styles.formGroup}>
            <label>Start time</label>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>
          <div className={styles.formGroup}>
            <label>End time</label>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* About the role */}
      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <FiInfo className={styles.icon} />
          <h3>About the role</h3>
        </div>
        <p className={styles.descriptionText}>
          Provide candidates with a clear understanding of the role, daily
          responsibilities and qualifications required.
        </p>

        <div className={styles.formGroup}>
          <label>Description</label>
          <textarea
            rows="5"
            required
            placeholder="Copy and paste the job description here."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <JobEditor value={requirements} onChange={setRequirements}/>
      
      </section>


        <section className={styles.card}>
        <div className={styles.cardHeader}>
          <BsCurrencyDollar className={styles.icon} />
          <h3>Pay</h3>
        </div>

           <div className={styles.radioGroup}>
          <div className={styles.radioItem}>
            <input
              type="radio"
              id="fixed"
              name="paymentType"
              value="Fixed"
              checked={paymentInterval === "Fixed"}
              onChange={(e) => setPaymentInterval(e.target.value)}
              
            />
            <label htmlFor="fixed">Fixed</label>
          </div>

          <div className={styles.radioItem}>
            <input
              type="radio"
              id="hourly"
              name="paymentType"
              value="Hourly"
              checked={paymentInterval === "Hourly"}
              onChange={(e) => setPaymentInterval(e.target.value)}
            />
            <label htmlFor="hourly">Hourly</label>
          </div>

          <div className={styles.radioItem}>
            <input
              type="radio"
              id="commission"
              name="paymentType"
              value="Commission"
              checked={paymentInterval === "Commission"}
              onChange={(e) => setPaymentInterval(e.target.value)}
            />
            <label htmlFor="commission">Commission</label>
          </div>
        </div>
     
        <div className={styles.formGroup}>
          <label>Currency</label>
          <CurrencyList onSelect={setCurrency} />
        </div>

        <div className={styles.formGroup}>
          <label>Minimum Salary</label>
          <input
            type="text"
            placeholder="Minimum Salary"
            value={minSalary}
            required
            onChange={(e) => setMinSalary(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Maximum Salary</label>
          <input
            type="text"
            placeholder="Maximum Salary"
            value={maxSalary}
            required
            onChange={(e) => setMaxSalary(e.target.value)}
          />
        </div>

      </section>

       <div className={styles.btnBox1}>
           <button type="submit">Post Job</button>
        </div>

    </form>


    <ToastContainer />
    {loading ? <Preloader bgColor="#ffffff86" /> : null}
    
    </>




  );
}
