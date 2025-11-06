import styles from "../Styles/DashboardJobDetails.module.css";
import { FaUserCircle } from "react-icons/fa";
import { MdMoreVert } from "react-icons/md";
import { useState } from "react";
import CandidateDropdown from "./CandidateDropDown";
import useGetApplicants from "../Hooks/useGetApplicants";
import JobDate from "./DateHandler";
import useRegisterAdmin from "../Hooks/useRegisterAmin";
import useGetAllAdmin from "../Hooks/useGetAllAdmin";
import Preloader from "../Components/Preloader";
import { ToastContainer } from "react-toastify";

const RegisterAdmin = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const {addAdmin, loading2} = useRegisterAdmin();
  const {adminRoles, refreshAdmins,  loading} = useGetAllAdmin();
  console.log(adminRoles)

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
      


      {/* --- Candidates Section --- */}
      <div className={styles.candidatesSection}>


        <form className={styles.mainRegForm} onSubmit={handleAdmin}>
          <h3>Register Admin</h3>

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
              <th>FULL NAME</th>
              <th>EMAIL ADDRESS</th>
              <th>ROLE</th>
              <th>CREATED ON</th>
            </tr>
          </thead>

          <tbody>
            {adminRoles.map((c) =>{
                return  <tr key={c.id}>
             
                <td className={styles.userCell}>
                  <FaUserCircle size={30} className={styles.avatar} />
                  {`${c.firstName} ${c.lastName}`}
                </td>
                <td>{c.email}</td>
                <td>{c.role}</td>
                <td>{ <JobDate isoDate={c.updatedAt} />}</td>
              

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
