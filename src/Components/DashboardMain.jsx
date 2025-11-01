import styles from "../Styles/Dashboard.module.css";
import { AiOutlineAppstore } from "react-icons/ai";
import { HiOutlineBriefcase } from "react-icons/hi";
import { TbUserSquareRounded } from "react-icons/tb";
import { FaRegFileAlt } from "react-icons/fa";
import { FaListUl } from "react-icons/fa";
import useAdmin from "../Hooks/useAdminCount";
import DashboardShowJobs from "./DashboardShowJobs";

export default function DashboardMain(){
  const { admin} = useAdmin();

   


    return <>
                    <div className={styles.cardBox}>
                    <div className={styles.cardBoxInfo}>
                        <div className={styles.iconBox1}>
                            <HiOutlineBriefcase fontSize={45}/>
                            <p>Posted Jobs</p>
                        </div>

                        <div>
                            <h3>{admin ? admin.jobs : 0}</h3>
                        </div>
                    </div>


                     <div className={styles.cardBoxInfo}>
                        <div className={styles.iconBox2}>
                            <TbUserSquareRounded fontSize={45}/>
                            <p>Candidates</p>
                        </div>

                        <div>
                            <h3>{admin ? admin.candidates : 0}</h3>
                        </div>
                    </div>


                      <div className={styles.cardBoxInfo}>
                        <div className={styles.iconBox3}>
                            <FaRegFileAlt fontSize={45}/>
                            <p>Applications</p>
                        </div>

                        <div>
                            <h3>{admin ? admin.applications : 0}</h3>
                        </div>
                    </div>

                     <div className={styles.cardBoxInfo}>
                        <div className={styles.iconBox4}>
                            <FaListUl fontSize={40}/>
                            <p>Staffing Requirements</p>
                        </div>

                        <div>
                            <h3>{admin ? admin.requirements : 0}</h3>
                        </div>
                    </div>
                </div>


                
                <div className={styles.dashboardMainBox}>
                    <div className={styles.jobsPosted}>
                        <AiOutlineAppstore />
                        <h2>Job Applications</h2>
                    </div>


                <DashboardShowJobs />

                    {/* <div className={styles.errorBox}>
                        <PiTrashLight fontSize={90} fill="#dfdadaff"  />
                        <h3>No appliations found</h3>
                        <p>Job Applications will show here</p>
                    </div> */}

                </div>
    </>
}