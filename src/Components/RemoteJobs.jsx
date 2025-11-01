import styles from "../Styles/RemoteJobs.module.css";
import { useEffect } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { FaListCheck } from "react-icons/fa6";
import { FaRegPaperPlane } from "react-icons/fa";

export default function RemoteJobs(){
    useEffect( () => {
        window.scrollTo(0,0);
    []})

    return <div className={styles.remoteBox}>
            <div>
                <h2>How it Works</h2>
            </div>

            <div className={styles.worksBox}>
                <div className={styles.box2}>
                    <div><IoSearchSharp fontSize={50}/></div>
                    <h3>Find Job</h3>
                    <p>Search for jobs that fits your interest to get started</p>
                </div>


                <div className={styles.box3}>
                    <div><FaListCheck fontSize={45}/></div>
                    <h3>Available Jobs</h3>
                    <p>You will get a preview of all the list of jobs you searched for.</p>
                </div>


                  <div className={styles.box4}>
                    <div><FaRegPaperPlane fontSize={45}/></div>
                    <h3>Apply for Job</h3>
                    <p>You can then apply for your choice of your job.</p>
                </div>

            
            </div>
    </div>
}