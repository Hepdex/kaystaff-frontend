import styles from "../Styles/Steps2.module.css";
import stepsImg from "../assets/step2.jpg";

export default function Steps2(){
    return <div className={styles.stepsMainBox11}>

        <div className={styles.stepsHead}>
            <h2>How It Works</h2>
            <p>Our Simple 5-Step Process</p>
        </div>

       <div className={styles.stepMain3} data-aos="fade-right">
         <div className={styles.stepBox1}>
            <div className={styles.stepLevel}>
                <div className={styles.icon1}>
                    <span className={styles.stepBox}>1</span>
                </div>
             
                <div>
                    <p className={styles.stepHead22}>Discovery Call</p>
                    <span className={styles.pBoxText}>We understand your business and workforce needs.</span>
                </div>
            </div>

            <div className={styles.stepLevel}>
                <div className={styles.icon1}>
                     <span className={styles.stepBox}>2</span>
                </div>
                
                <div className={styles.mainText2}>
                    <p className={styles.stepHead22}>Candidate Sourcing</p>
                    <span className={styles.pBoxText}>We recruit, screen, and interview.</span>
                </div>
            </div>

            <div className={styles.stepLevel}>
                <div className={styles.icon1}>
                     <span className={styles.stepBox}>3</span>
                </div>
                
                <div className={styles.mainText2}>
                    <p className={styles.stepHead22}>Client Submission</p>
                    <span className={styles.pBoxText}>We present top candidates tailored to your goals.</span>
                </div>
            </div>

            <div className={styles.stepLevel}>

                <div className={styles.icon1}>
                     <span className={styles.stepBox}>4</span>
                </div>
                
                <div className={styles.mainText2}>
                    <p className={styles.stepHead22}>Placement & Onboarding</p>
                    <span className={styles.pBoxText}>We handle the paperwork and onboarding process.</span>
                </div>
            
            </div>

            <div className={styles.stepLevel}>
                <div className={styles.icon1}>
                     <span className={styles.stepBox}>5</span>
                </div>
                
                <div className={styles.mainText2}>
                    <p className={styles.stepHead22}>Ongoing Support</p>
                    <span className={styles.pBoxText}>We manage payroll, compliance, and performance reviews.</span>
                </div>
    
            </div>
        </div>

        <div className={styles.stepBoxImg} data-aos="fade-left">
            <img src={stepsImg} alt="stepImg" />
        </div>


       </div>
    </div>
}