import styles from "../Styles/Policy.module.css";
import { useEffect } from "react";


export default function Terms(){

    useEffect(() => {
        window.scrollTo(0,0);
    }, []);

    
    return <div className={styles.policyBox}>

        <div className={styles.policyHeader}>
            <h1>Terms of Use</h1>
            <p>Effective Date: 16/09/2025</p>
            <p className={styles.pBottom}>Last Updated: 16/09/2025</p>
        </div>


        <div className={styles.policyContent1}>
            <p>Welcome to Kaystaff LLC (“we,” “our,” “us”). By accessing or using our website, recruitment services, or any related platforms (collectively, the “Services”), you agree to be bound by these Terms of Use (“Terms”). Please read them carefully before using our Services.</p>
        </div>



         <div className={styles.policyContent2}>
           <h3>1. Acceptance of Terms</h3>
           <p>By using our Services, you confirm that you are at least 18 years old (or the age of majority in your jurisdiction) and have the legal authority to agree to these Terms. If you do not agree, you must not use our Services.</p>
        </div>


         <div className={styles.policyContent2}>
           <h3>2. Services Provided</h3>
           <p>Job postings and employment opportunities.</p>
           <li>Candidate application review and placement.</li>
           <li>Employer staffing support and workforce management.</li>
            <p>We do not guarantee employment, job offers, or candidate placements.</p>
        </div>



        <div className={styles.policyContent2}>
           <h3>3. User Responsibilities</h3>
           <p>When using our Services, you agree to:</p>
           <li>Provide accurate, current, and complete information.</li>

            <li>Use our Services only for lawful purposes.</li>

            <li>Not misrepresent your qualifications, identity, or affiliation.</li>

            <li>Not use our Services to distribute spam, harmful code, or unlawful content.</li>

           <p>Maintain the confidentiality of any login credentials associated with your account.</p>
        </div>




         <div className={styles.policyContent2}>
           <h3>4. Intellectual Property</h3>
           <p>All content, trademarks, logos, and materials available through our Services are the property of [Your Staffing Agency Name] or our licensors. You may not copy, reproduce, distribute, or use our content without prior written consent, except for personal, non-commercial use related to job seeking or hiring.</p>
        </div>


         <div className={styles.policyContent2}>
           <h3>5. Third-Party Links</h3>
           <p>Our Services may contain links to third-party websites. We are not responsible for the content, policies, or practices of any third-party sites. Accessing these sites is at your own risk.</p>
        </div>



         <div className={styles.policyContent2}>
           <h3>6. Disclaimers</h3>
           <li>We do not guarantee that you will secure employment, a job offer, or a candidate placement through our Services.</li>
           <li>Our Services are provided “as is” and “as available,” without warranties of any kind, whether express or implied, including fitness for a particular purpose, accuracy, or non-infringement.</li>
        </div>

         <div className={styles.policyContent2}>
           <h3>7. Limitation of Liability</h3>
           <p>To the maximum extent permitted by law, [Your Staffing Agency Name] shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including lost profits or opportunities, arising out of or related to your use of our Services.</p>
        
        </div>


         <div className={styles.policyContent2}>
           <h3>8. Indemnification</h3>
           <p>You agree to indemnify and hold harmless [Your Staffing Agency Name], its affiliates, officers, employees, and agents from any claims, liabilities, damages, costs, or expenses arising out of your use of the Services or violation of these Terms.</p>
        </div>

         <div className={styles.policyContent2}>
           <h3>9. Termination</h3>
           <p>We may suspend or terminate your access to our Services at any time, with or without cause, and without prior notice.</p>
        </div>


         <div className={styles.policyContent2}>
           <h3>10. Governing Law</h3>
           <p>These Terms are governed by and construed in accordance with the laws of [Your State/Country], without regard to conflict of law principles.</p>
        </div>

         <div className={styles.policyContent2}>
           <h3>11. Changes to Terms</h3>
           <p>These Terms are governed by and construed in accordance with the laws of [Your State/Country], without regard to conflict of law principles.</p>
        </div>


         <div className={styles.policyContent2}>
           <h3>12. Contact Us</h3>
           <p>If you have questions about these Terms, please contact us:</p>


           <strong>Kaystaff LLC</strong>
           <p>info@kaystaff.com</p>
        </div>


         

    </div>
};