import styles from "../Styles/Dashboard.module.css";
import Logo from "../Components/Logo";
import { Link } from "react-router-dom";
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



export default function Dashboard(props){
    
    return <div className={styles.dashboardBox}>

        <div className={styles.dashboardHeader}>
            <Logo width={130} />

            <div className={styles.headUser}>
                <EmailAvatar email="tech@hepdex.com" />
            
                <FaRegBell fontSize={30} fill="#ccc"/>
            </div>
        </div>

        <div className={styles.mainDashboard}>
            <div className={styles.sideBar}>
                
                    <div className={styles.dashboardLinks}>
                        <Link to="/dashboard"> <MdOutlineDashboard fontSize={20}/> <p> Dashboard</p></Link>
                         <Link to="/dashboard/post-job"><FiSend fontSize={20}/> <p> Post Jobs</p></Link>
                        <Link to="/dashboard/jobs"> <HiOutlineBriefcase fontSize={20}/> <p> Jobs</p></Link>
                        <Link to="/dashboard/candidates"><TbUserSquareRounded fontSize={20}/> <p> Candidates</p></Link>
                         <Link to="/dashboard/applications"><FaRegFileAlt fontSize={20}/> <p>Applications</p></Link>
                         <Link to="/dashboard/requirements"><MdOutlineEditNote fontSize={28}/> <p>Requiremets</p></Link>
                         <Link to="/dashboard/messages"><AiOutlineMessage fontSize={20}/> <p>Messages</p></Link>
                        <Link onClick={props.logOut}><IoLogOutOutline fontSize={22}/> <p> Sign Out</p></Link>
                    </div>
            </div>


            <div className={styles.mainBox}>

                <Outlet />
               
            </div>


        </div>

    </div>
}