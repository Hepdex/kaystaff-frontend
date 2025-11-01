import styles from "../Styles/Hero.module.css";
import image1 from "../assets/img40.png";
import { FaArrowRight } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

export default function Hero(){

    const navigate = useNavigate();

    
    return <div className={styles.hero}>
        <div className={styles.imgBoxBanner}>
            <img src={image1} alt="banner" />
        </div>

        <div className={styles.mainTextBox}>
            <h1>Your Talent Partner <br/> for Staffing & Workforce 
            Solutions.</h1>
            <p>We help businesses scale with top-tier W-2 and 1099 talent while simplifying payroll and compliance. Whether you're hiring or job hunting — we’ve got you covered.</p>

          <div className={styles.featureMain}>
            <div className={styles.featureCard}>
                <button className={styles.featureBox} onClick={() => navigate("/hire-talents")}>
                    <h2>Hire Talent</h2>
                    <FaArrowRight fill="#fff" fontSize={18}/>
                </button>
            </div>

            <div className={styles.featureCard}>
                <button className={styles.featureBox2} onClick={() => navigate("/find-jobs")}>
                      <h2>Find Jobs</h2>
                      <FaArrowRight fill="#8cbbe9ff" fontSize={18}/>
                </button>
            </div>
          </div>
        </div>

        
    </div>

}