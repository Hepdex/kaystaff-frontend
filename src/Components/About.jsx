import styles from "../Styles/About.module.css";
import aboutImg from "../assets/aboutImg.jpg";
import { MdOutlineWorkspacePremium } from "react-icons/md";
import { HiOutlineUsers } from "react-icons/hi2";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function About(){

useEffect(() => {
    AOS.init();
    window.scrollTo(0,0);
  }, [])


  const navigate = useNavigate();

    return <div className={styles.aboutContainer}>
        
        <h1>We help businesses scale with top-tier W-2 and 1099 talent while simplifying payroll and compliance. Whether you're <span>hiring or job hunting</span> — we’ve got you covered.</h1>

        <div className={styles.aboutBox}>
            <div className={styles.aboutImgBox} data-aos="fade-right">
                <img src={aboutImg} alt="aboutImg" />
            </div>

            <div className={styles.aboutText} data-aos="fade-left">
                <h2>Workforce Made Simple, Success Made Possible.</h2>
                <p>With over 15 years of experience in the employment industry, Kaystaff has built a reputation for excellence in recruitment. Our team of recruiters has a deep understanding of the job market and can help candidates navigate the hiring process with confidence. At Kaystaff, we are committed to providing exceptional service to both job seekers and employers. </p>


                <div className={styles.aboutCount}>
                    <div className={styles.iconContent}>
                        <div className={styles.iconBox}>
                            <MdOutlineWorkspacePremium  fontSize={60} />
                        </div>

                       <div className={styles.countText}>
                         <span>1,000+</span>
                       </div>

                        <div className={styles.countValue}>
                            <span>Customers Served</span>
                        </div>
                    </div>

                    <div className={styles.iconContent}>
                        <div className={styles.iconBox}>
                            <HiOutlineUsers fontSize={60} />
                        </div>

                       <div className={styles.countText}>
                         <span>3,000+</span>
                       </div>

                        <div className={styles.countValue}>
                            <span>Candidates Onboard</span>
                        </div>
                    </div>
                </div>

                <div className={styles.hireBtn}>
                    <button onClick={() => navigate("/hire-talents")}>Hire Talents <IoIosArrowRoundForward fontSize={40} /></button>
                </div>
            </div>


        </div>

           
    </div>
};


