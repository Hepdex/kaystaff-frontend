import styles from "../Styles/DashboardJobDetails.module.css";
import { FaUserCircle } from "react-icons/fa";
import { MdMoreVert } from "react-icons/md";
import { useState, useEffect } from "react";
import CandidateDropdown from "./CandidateDropDown";
import { useParams } from "react-router-dom";
import api from "../Hooks/Api";
import useGetApplicants from "../Hooks/useGetApplicants";
import JobDate from "./DateHandler";
import useRegisterAdmin from "../Hooks/useRegisterAmin";
import Preloader from "../Components/Preloader";
import { ToastContainer } from "react-toastify";

const RegisterAdmin = () => {
  const {id} = useParams();
  const [openMenu, setOpenMenu] = useState(null);
  const [jobDetails, setJobDetails] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const {addAdmin, loading2} = useRegisterAdmin();

  const {applicants} = useGetApplicants();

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

        window.scrollTo(0,0);
    }, [])



  const handleMenuToggle = (id) => {
    setOpenMenu(openMenu === id ? null : id);
  };

  const closeDropdown = () => {
    setOpenMenu(null);
  }


  const handleAdmin = async (e) => {
    e.preventDefault();

    const email = e.target.elements.email.value;
    const firstName = e.target.elements.firstName.value;
    const lastName = e.target.elements.lastName.value;
    const password = e.target.elements.password.value;


   await addAdmin(email, firstName, lastName, password)



  };

  if(loading){
    return <p>Loading...</p>
  }


  return (
    <div className={styles.container}>
      
      <div className={styles.header}>
        <div>

          <h2 className={styles.jobTitle}>Register Admin</h2>


        </div>

        <div className={styles.salarySection}>
         
        </div>
      </div>

      {/* --- Candidates Section --- */}
      <div className={styles.candidatesSection}>


        <form className={styles.mainRegForm} onSubmit={handleAdmin}>
          <h3>Add Admin</h3>

          <div className={styles.regForm}>
              
                  <div className={styles.regFormInp}>
                    <label>Email address</label>
                    <input type="email" placeholder="Enter email address" name="email"  required />
                </div>

                <div className={styles.regFormInp}>
                    <label>First name</label>
                    <input placeholder="Enter first name" name="firstName" required />
                </div>
          
           
              <div className={styles.regFormInp}>
                <label>last name</label>
                 <input placeholder="Enter last name" name="lastName" required />
             </div>

             <div className={styles.regFormInp}>
                <label>Password</label>
                 <input type="password" placeholder="Enter password" name="password" required />
             </div>
         
          </div>

           <button className={styles.btnAdd}>Add</button>
          </form>
       

        <table className={styles.table}>
          <thead>
            <tr>
              <th></th>
              <th>EMAIL ADDRESS</th>
              <th>FIRST NAME</th>
              <th>LAST NAME</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {applicants.map((c) =>{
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
                <td><button>Delete</button></td>

                {/* More menu */}
                <td className={styles.moreCell}>
                  <div
                    className={styles.moreButton}
                    onClick={() => handleMenuToggle(c.id)}
                  >
                    <MdMoreVert className={styles.moreBtn} size={20} />
                  </div>

                  {openMenu === c.id && (
                   <CandidateDropdown setShowDropdown={closeDropdown} />
                  )}
                </td>
              </tr>
              }
            })}
          </tbody>
        </table>

            
      </div>

      {loading2 ? <Preloader bgColor="#ffffff86"  /> : null}
      <ToastContainer />
    </div>
  );
};

export default RegisterAdmin;
