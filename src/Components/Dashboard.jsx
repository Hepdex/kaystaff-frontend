import styles from "../Styles/Dashboard.module.css";
import Logo from "../Components/Logo";
import { NavLink } from "react-router-dom";
import { FaRegBell } from "react-icons/fa";
import { MdOutlineDashboard } from "react-icons/md";
import { HiOutlineBriefcase } from "react-icons/hi";
import { IoLogOutOutline } from "react-icons/io5";
import { MdOutlineEditNote } from "react-icons/md";
import { TbUserSquareRounded } from "react-icons/tb";
import { FaRegFileAlt } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import { AiOutlineMessage } from "react-icons/ai";
import EmailAvatar from "./EmailAvatar";
import { Outlet} from "react-router-dom";
import { HiOutlineUser } from "react-icons/hi2";
import useAdminInfo from "../Hooks/useAdminInfo";
import { CiMenuBurger } from "react-icons/ci";
import { useState} from "react";
import { useNavigate } from "react-router-dom";


export default function Dashboard(props){

    const {admin} = useAdminInfo();
    const [isNav, setIsNav] = useState(false);
    const navigate = useNavigate();
   
    return <div className={styles.dashboardBox}>

        <div className={styles.dashboardHeader}>
            <Logo width={130} />

            <div className={styles.headUser}>
                <EmailAvatar email={admin.email} />
                
                <FaRegBell className={styles.bellBox} fontSize={30} fill="#ccc" onClick={() => navigate("/dashboard/messages")}/>
            </div>

            <div className={styles.mobileNav}>
                <CiMenuBurger onClick={() => setIsNav(!isNav)} fontSize={30}/>
            </div>
        </div>

        <div className={styles.mainDashboard}>


            <div className={isNav ? `${styles.sideBar}  ${styles.sideActive}` : `${styles.sideBar}`}>
                
                    <div className={styles.dashboardLinks}>
                        <NavLink
                        onClick={() => setIsNav(false)}
                        className={({ isActive }) =>
                        isActive ? `${styles.active}` : ""
                        }
                         to="/dashboard" end> <MdOutlineDashboard fontSize={20}/> <p> Dashboard</p>
                         </NavLink>

                           <NavLink 
                            onClick={() => setIsNav(false)}
                        className={({ isActive }) =>
                        isActive ? `${styles.active}` : ""
                        }
                        to="/dashboard/register-admin" end><HiOutlineUser fontSize={20}/> <p> Register Admin</p>
                        </NavLink>

                        <NavLink 
                         onClick={() => setIsNav(false)}
                        className={({ isActive }) =>
                        isActive ? `${styles.active}` : ""
                        }
                        to="/dashboard/post-job" end><FiSend fontSize={20}/> <p> Post Jobs</p>
                        </NavLink>

                        <NavLink
                         onClick={() => setIsNav(false)}
                          className={({ isActive }) =>
                        isActive ? `${styles.active}` : ""
                        }
                         to="/dashboard/jobs" end> <HiOutlineBriefcase fontSize={20}/> <p> Jobs</p>
                         </NavLink>

                        <NavLink 
                         onClick={() => setIsNav(false)}
                        className={({ isActive }) =>
                        isActive ? `${styles.active}` : ""
                        } to="/dashboard/candidates" end><TbUserSquareRounded fontSize={20}/> <p> Candidates</p>
                        </NavLink>

                        <NavLink 
                         onClick={() => setIsNav(false)}
                            className={({ isActive }) =>
                        isActive ? `${styles.active}` : ""
                        }
                        to="/dashboard/applications" end><FaRegFileAlt fontSize={20}/> <p>Applications</p>
                        </NavLink>

                        <NavLink
                         onClick={() => setIsNav(false)} 
                        className={({ isActive }) =>
                        isActive ? `${styles.active}` : ""
                        } to="/dashboard/requirements" end><MdOutlineEditNote fontSize={28}/> <p>Requiremets</p>
                        </NavLink>

                        <NavLink 
                         onClick={() => setIsNav(false)}
                        className={({ isActive }) =>
                        isActive ? `${styles.active}` : ""
                        } to="/dashboard/messages" end><AiOutlineMessage fontSize={20}/> <p>Messages</p></NavLink>

                        <NavLink className={({ isActive }) =>
                        isActive ? `` : ""
                        }  onClick={props.logOut}><IoLogOutOutline fontSize={22}/> <p> Sign Out</p></NavLink>
                    </div>
            </div>




            


            <div className={styles.mainBox}>

                <Outlet />
               
            </div>


        </div>

    </div>
}