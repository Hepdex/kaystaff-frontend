import styles from "../Styles/Steps.module.css";
import { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function Steps(){

      useEffect(() => {
        AOS.init();
        }, [])


    return <div className={styles.stepsBox}>
        <div className={styles.stepsHead}>
            <h2>How It Works</h2>
            <p>Our Simple 5-Step Process</p>
        </div>

        <div className={styles.stepCardBox}>
            <div className={styles.stepCard} data-aos="fade-up">
                <div className={styles.stepText}>
                    <h2>Discovery Call</h2>
                    <p>We understand your business and workforce needs.</p>
                </div>

                <div className={styles.stepNumber}>
                    <p>01</p>
                </div>
            </div>


              <div className={styles.stepCard} data-aos="fade-up">
                <div className={styles.stepText}>
                    <h2>Candidate Sourcing</h2>
                    <p>We recruit, screen, and interview.</p>
                </div>

                <div className={styles.stepNumber}>
                    <p>02</p>
                </div>
            </div>


              <div className={styles.stepCard} data-aos="fade-up">
                <div className={styles.stepText}>
                    <h2>Client Submission</h2>
                    <p>We present top candidates tailored to your goals.</p>
                </div>

                <div className={styles.stepNumber}>
                    <p>03</p>
                </div>
            </div>

              <div className={styles.stepCard} data-aos="fade-up">
                <div className={styles.stepText}>
                    <h2>Placement & Onboarding</h2>
                    <p>We handle the paperwork and onboarding process.</p>
                </div>

                <div className={styles.stepNumber}>
                    <p>04</p>
                </div>
            </div>

              <div className={styles.stepCard}>
                <div className={styles.stepText}>
                    <h2>Ongoing Support </h2>
                    <p>We manage payroll, compliance, and performance reviews.</p>
                </div>

                <div className={styles.stepNumber}>
                    <p>05</p>
                </div>
            </div>
        </div>
    </div>
}