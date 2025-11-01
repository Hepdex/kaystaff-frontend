import styles from "../Styles/Policy.module.css";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Ethics(){

    useEffect(() => {
        window.scrollTo(0,0);
    }, []);
    
    return <div className={styles.policyBox}>

        <div className={styles.policyHeader}>
            <h1>Compliance and Ethics</h1>
            <p>Effective Date: 16/09/2025</p>
            <p className={styles.pBottom}>Last Updated: 16/09/2025</p>
        </div>


        <div className={styles.policyContent1}>
            <p>At Kaystaff LLC, we believe that success is built on integrity, fairness, and respect. Our Compliance and Ethics program reflects our commitment to conducting business responsibly, following applicable laws, and upholding the highest ethical standards in all interactions with candidates, employees, clients, and partners.</p>
        </div>



         <div className={styles.policyContent2}>
                  <h3>Our Compliance Commitment</h3>
                  <p>We are dedicated to complying with all laws, regulations, and industry standards that govern staffing and employment services, including but not limited to:</p>
                  <li><strong>Equal Employment Opportunity (EEO):</strong> We do not discriminate based on race, color, religion, gender, sexual orientation, gender identity, national origin, age, disability, veteran status, or any other protected characteristic.</li>
       
                   <li><strong>Labor and Employment Laws:</strong> We comply with wage, hour, workplace safety, and immigration requirements.</li>
       
                   <li><strong>Data Privacy:</strong> We handle candidate and client information in accordance with applicable privacy regulations (e.g., GDPR, CCPA) and our <Link to="/policy">Privacy Polcy</Link>.</li>
       
                   <li><strong>Anti-Harassment and Workplace Respect:</strong>We are committed to providing safe, respectful, and inclusive work environments for everyone we serve.</li>
        </div>
       

         <div className={styles.policyContent2}>
                  <h3>Our Ethical Principles</h3>
                  <p>We expect our team and partners to conduct themselves with integrity at all times. This means:</p>
                  <li><strong>Honesty and Transparency:</strong> Communicating truthfully with candidates, employees, and clients.</li>
       
                   <li><strong>Fair Practices:</strong> Matching candidates to opportunities based on skills, experience, and career goals—not bias or favoritism.</li>
       
                   <li><strong>Respect and Dignity:</strong> Treating every individual with courtesy, fairness, and professionalism.</li>
       
                   <li><strong>Accountability:</strong>Taking responsibility for our actions and decisions.</li>
                   <li><strong>Avoiding Conflicts of Interest:</strong>Acting in the best interest of candidates and clients without personal or financial bias.</li>
        </div>
       


      

         <div className={styles.policyContent2}>
           <h3>Reporting Concerns</h3>
           <p>We encourage anyone—candidates, employees, or clients—to speak up if they encounter unethical conduct, noncompliance, or unfair treatment. Concerns may be reported directly to us through:</p>

            <strong>Kaystaff LLC</strong>
           <p>info@kaystaff.com</p>

           <p>All reports will be handled confidentially, and we prohibit retaliation against anyone who raises a concern in good faith.</p>
        </div>

         <div className={styles.policyContent2}>
           <h3>Continuous Improvement</h3>
           <p>Ethics and compliance are ongoing commitments. We regularly review our policies, provide employee training, and update our practices to ensure we continue to meet the highest standards of integrity, professionalism, and accountability.</p>
        </div>



         

    </div>
};