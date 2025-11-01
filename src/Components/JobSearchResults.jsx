import styles from "../Styles/RemoteJobs.module.css";
import { useEffect } from "react";
import { FaFilter } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { RiShareForwardLine } from "react-icons/ri";
import { IoPaperPlaneOutline } from "react-icons/io5";

export default function JobSearchResults(){
    useEffect( () => {
        window.scrollTo(0,0);
    []})

    return <div className={styles.remoteBox}>
        <div className={styles.resultBox}>
                <p className={styles.filtop}><FaFilter /> Sort and Filter | 20 Results for Developer</p>

            <div className={styles.mainSearch}>
                <div className={styles.mainContent}>
                    <p>Aug 27, 2025</p>

                    <div className={styles.boxMain}>
                         <p><FaRegHeart fill="orangered" /> Save</p>
                        <p><RiShareForwardLine fill="001a4c" /> Share</p>
                        <p><IoPaperPlaneOutline fill="green"/> Apply</p>
                    </div>
                </div>
                
                <div className={styles.nameBox}>
                    <h4>React Developer</h4>
                    <p>San Diego, CA | Programmer / React Developer | Contract |$41 - $51 (hourly estimate)</p>
                </div>

                <div className={styles.description}>
                    <p>A university is looking for a true Tableau Developer to help with a data and reports migration projectWe are a company committed to creating diverse and inclusive environments where people can bring... <span>read more</span></p>
                </div>

                <button className={styles.btn}>View job</button>

            </div>



             <div className={styles.mainSearch}>
                <div className={styles.mainContent}>
                    <p>Sep 1, 2025</p>

                    <div className={styles.boxMain}>
                        <p><FaRegHeart fill="orangered" /> Save</p>
                        <p><RiShareForwardLine fill="001a4c" /> Share</p>
                        <p><IoPaperPlaneOutline fill="green"/> Apply</p>
                    </div>
                </div>
                
                <div className={styles.nameBox}>
                    <h4>React Developer</h4>
                    <p>Florida, CA | Programmer / React Developer | Contract |$50 - $100 (hourly estimate)</p>
                </div>

                <div className={styles.description}>
                    <p>A university is looking for a true Tableau Developer to help with a data and reports migration projectWe are a company committed to creating diverse and inclusive environments where people can bring... <span>read more</span></p>
                </div>

                <button className={styles.btn}>View job</button>

            </div>

             <div className={styles.mainSearch}>
                <div className={styles.mainContent}>
                    <p>Aug 15, 2025</p>

                    <div className={styles.boxMain}>
                        <p><FaRegHeart fill="orangered" /> Save</p>
                        <p><RiShareForwardLine fill="001a4c" /> Share</p>
                        <p><IoPaperPlaneOutline fill="green"/> Apply</p>
                    </div>
                </div>
                
                <div className={styles.nameBox}>
                    <h4>React Developer</h4>
                    <p>New York, CA | Programmer / React Developer | Contract |$50 - $100 (hourly estimate)</p>
                </div>

                <div className={styles.description}>
                    <p>A university is looking for a true Tableau Developer to help with a data and reports migration projectWe are a company committed to creating diverse and inclusive environments where people can bring... <span>read more</span></p>
                </div>

                <button className={styles.btn}>View job</button>

            </div>


             <div className={styles.mainSearch}>
                <div className={styles.mainContent}>
                    <p>Sep 1, 2025</p>

                    <div className={styles.boxMain}>
                        <p><FaRegHeart fill="orangered" /> Save</p>
                        <p><RiShareForwardLine fill="001a4c" /> Share</p>
                        <p><IoPaperPlaneOutline fill="green"/> Apply</p>
                    </div>
                </div>
                
                <div className={styles.nameBox}>
                    <h4>Node.js Developer</h4>
                    <p>Florida, CA | Programmer / React Developer | Contract |$50 - $100 (hourly estimate)</p>
                </div>

                <div className={styles.description}>
                    <p>A university is looking for a true Tableau Developer to help with a data and reports migration projectWe are a company committed to creating diverse and inclusive environments where people can bring... <span>read more</span></p>
                </div>

                <button className={styles.btn}>View job</button>

            </div>


             <div className={styles.mainSearch}>
                <div className={styles.mainContent}>
                    <p>July 20, 2025</p>

                    <div className={styles.boxMain}>
                        <p><FaRegHeart fill="orangered" /> Save</p>
                        <p><RiShareForwardLine fill="001a4c" /> Share</p>
                        <p><IoPaperPlaneOutline fill="green"/> Apply</p>
                    </div>
                </div>
                
                <div className={styles.nameBox}>
                    <h4>Python Developer</h4>
                    <p>Canada, CA | Programmer / React Developer | Contract |$50 - $100 (hourly estimate)</p>
                </div>

                <div className={styles.description}>
                    <p>A university is looking for a true Tableau Developer to help with a data and reports migration projectWe are a company committed to creating diverse and inclusive environments where people can bring... <span>read more</span></p>
                </div>

                <button className={styles.btn}>View job</button>

            </div>
        </div>
    </div>
}