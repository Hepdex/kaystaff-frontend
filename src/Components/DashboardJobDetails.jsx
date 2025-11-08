import styles from "../Styles/DashboardJobDetails.module.css";
import { FaUserCircle, FaCheckCircle } from "react-icons/fa";
import { CiHome } from "react-icons/ci";
import { HiOutlineBriefcase } from "react-icons/hi2";
import { IoLocationOutline } from "react-icons/io5";
import { MdEdit, MdClose, MdMoreVert } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../Hooks/Api";
import { convertCurrency } from "../utilities/ConvertCurrency";
import useGetApplicants from "../Hooks/useGetApplicants";
import JobDate from "./DateHandler";
import { useNavigate } from "react-router-dom";
import DashboardCandidateDropdown from "./DashboardCandidateDropdown";
import CandidateModal from "./CandidateModal";
import DeleteModal from "./DeleteModal";
import useShortlistCandidates from "../Hooks/useShortlistCandidates";
import { ToastContainer } from "react-toastify";


const JobDetails = () => {
  const {id} = useParams();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null);
  const [jobDetails, setJobDetails] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const [isOpen, setIsOpen] = useState(false);
  const [isdel, setisDel] = useState(false);
  const [candidateInfo, setCandidateInfo] = useState(false);
  const [isToggled, setIsToggled] = useState(false);
  const [isAll, setIsAll] = useState(true);
  const [active, setActive] = useState(false);
  const {applicants, refreshApplicants, setApplicants} = useGetApplicants();
  const {shortListCandidates} = useShortlistCandidates();

  const shortListedApplicants = applicants.filter(job => job.status == "hired" && job.jobID === id);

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

            } catch (err) {
              setError(err.response?.data?.message || "Failed to load candidates");
            } finally {
              setLoading(false);
            }
        };
        getJobDetails();

        refreshApplicants();

        window.scrollTo(0,0);
    }, [isToggled])



  const handleMenuToggle = (id) => {
    setOpenMenu(openMenu === id ? null : id);
  };

  const closeDropdown = () => {
    setOpenMenu(null);
  }

  const handleDropdown2 = (info) => {
    setCandidateInfo(info);
    setIsOpen(true);
   }

   const openDeleteModal = (cinfo) => {
    setisDel(true);
    setCandidateInfo(cinfo);
   } 

   const showShortlistedApplicants = () => {
      setActive(true);
      setIsAll(false);
   }

  const showApplicants = () => {
      setActive(false);
      setIsAll(true);
   }

   const shortListCandidateHandler = async (id, candidateID) => {
      const status = "hired";
      await shortListCandidates(candidateID, id, status);
      setIsToggled(!isToggled);
   };

    
   const deleteCandidate = async (info) => {

    const id = info.id;
    setLoading(true);
        try {
              const token = localStorage.getItem("token");
              const response = await api.delete(`/admin/users/${id}`, {
                    headers: {
                  Authorization: `Bearer ${token}`,
                }
              });

              setLoading(false);
              setIsToggled(!isToggled);

              notify("success", "Candidate deleted sucessfully")
          
            } catch (err) {
              setError(err.response?.data?.message || "Failed to Candidates");

            } finally {
               setLoading(false);
               setIsOpen(false);
               setisDel(false);
            }
   }


   

  if(loading){
    return <p>Loading...</p>
  }


  return (
    <div className={styles.container}>
      {/* --- Job Header --- */}
      <div className={styles.header}>
        <div>
          <h4 className={styles.sectionTitle}>Job details</h4>
          <h2 className={styles.jobTitle}>{jobDetails.jobTitle}</h2>

          <div className={styles.tags}>
            <span className={jobDetails.active ? `${styles.tag} ${styles.active}` : `${styles.tag} ${styles.closed}`}>
             {jobDetails.active ? <><FaCheckCircle /> Open</> : <><MdClose size={16} /> Closed</>}
            </span>

            <span className={styles.tag}>
              <CiHome size={16} /> {jobDetails.department}
            </span>
            <span className={styles.tag}>
              <HiOutlineBriefcase size={16} /> {jobDetails.jobType}
            </span>
            <span className={styles.tag}>
              <IoLocationOutline size={16} /> {jobDetails.country}
            </span>
          </div>
        </div>

        <div className={styles.salarySection}>
          <button className={styles.editButton} onClick={() => navigate(`/dashboard/edit-job/${id}`)}>
            <MdEdit size={18} /> Edit job
          </button>
          <div className={styles.salary}>{convertCurrency(jobDetails.minSalary, jobDetails.currency)} - {convertCurrency(jobDetails.maxSalary, jobDetails.currency)} {jobDetails.currency}<span>/{jobDetails.paymentInterval}</span></div>
        </div>
      </div>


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


      {/* --- Candidates Section --- */}
      <div className={styles.candidatesSection}>
      <div className={styles.candBox}>
          {/* <div className={styles.searchBar}>
            <IoMdSearch size={18} />
            <input type="text" placeholder="Search candidates" />
          </div> */}

          <div className={styles.shortBox}>
             <div className={styles.filterTabs}>
                  <button className={isAll ? `${styles.tab} ${styles.active2}` : `${styles.tab}`} onClick={showApplicants}>All Candidates</button>
                  <button className={active ? `${styles.tab}  ${styles.active2}` : `${styles.tab}`} onClick={showShortlistedApplicants}>Shortlisted ({shortListedApplicants.length})</button>
                </div>
          </div>
      </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th></th>
              <th>CANDIDATES</th>
              <th>PHONE</th>
              <th>EMAIL</th>
              <th>LOCATION</th>
              <th>APPLIED ON</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {isAll ? applicants.map((c) =>{
              if(c.jobID === id){
                return  <tr key={c.id}>
                <td></td>
                <td className={styles.userCell}>
                  <FaUserCircle size={30} className={styles.avatar} />
                  {`${c.Candidate.firstName} ${c.Candidate.lastName}`}
                </td>
                <td>{c.Candidate.phoneNumber}</td>
                <td>{c.Candidate.email}</td>
                <td>{c.Candidate.location}</td>
                <td>{<JobDate isoDate={c.Candidate.createdAt} />}</td>

                <td className={styles.moreCell}>
                  <div
                    className={styles.moreButton}
                    onClick={() => handleMenuToggle(c.id)}
                  >
                    <MdMoreVert className={styles.moreBtn} size={20} />
                  </div>

                  {openMenu === c.id && (
                   <DashboardCandidateDropdown setShowDropdown={closeDropdown} 
                   viewC={() => handleDropdown2(c.Candidate)} 
                    shortList={() => shortListCandidateHandler(c.id,  c.candidateID)}
                   delCandidate={() => openDeleteModal(c.Candidate)} />
                  )}
                </td>
              </tr>
              }
            }) : null}



              {active ? shortListedApplicants.map((c) =>{
              if(c.jobID === id){
                return  <tr key={c.id}>
                <td></td>
                <td className={styles.userCell}>
                  <FaUserCircle size={30} className={styles.avatar} />
                  {`${c.Candidate.firstName} ${c.Candidate.lastName}`}
                </td>
                <td>{c.Candidate.phoneNumber}</td>
                <td>{c.Candidate.email}</td>
                <td>{c.Candidate.location}</td>
                <td>{<JobDate isoDate={c.Candidate.createdAt} />}</td>

                <td className={styles.moreCell}>
                  <div
                    className={styles.moreButton}
                    onClick={() => handleMenuToggle(c.id)}
                  >
                    <MdMoreVert className={styles.moreBtn} size={20} />
                  </div>

                  {openMenu === c.id && (
                   <DashboardCandidateDropdown setShowDropdown={closeDropdown} 
                   viewC={() => handleDropdown2(c.Candidate)} 
                    shortList={() => shortListCandidateHandler(c.id,  c.candidateID)}
                   delCandidate={() => openDeleteModal(c.Candidate)} />
                  )}
                </td>
              </tr>
              }
            }) : null}
          </tbody>
        </table>
      </div>

      <ToastContainer />
    </div>
  );
};

export default JobDetails;
