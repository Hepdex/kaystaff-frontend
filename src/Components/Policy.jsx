import styles from "../Styles/Policy.module.css";
import { useEffect } from "react";

export default function Policy(){
 useEffect(() => {
        window.scrollTo(0,0);
    }, []);


    return <div className={styles.policyBox}>

        <div className={styles.policyHeader}>
            <h1>Privacy Policy</h1>
            <p>Effective Date: 16/09/2025</p>
            <p className={styles.pBottom}>Last Updated: 16/09/2025</p>
        </div>


        <div className={styles.policyContent1}>
            <p>Kaystaff LLC ("we," "our," "us") respects your privacy and is committed to protecting the personal information of our candidates, employees, and clients. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you interact with us through our website, recruitment services, and other related activities.</p>
        </div>



         <div className={styles.policyContent2}>
           <h3>1. Information We Collect</h3>
           <p>We may collect the following categories of information:</p>
           <li><strong>Personal Identification Information:</strong> Name, date of birth, address, phone number, email, identification documents, work authorization.</li>

            <li><strong>Employment-Related Information:</strong> Résumés, work history, education, skills, references, certifications, and other job application details.</li>

            <li><strong>Financial Information:</strong> Bank details, tax forms, payroll information (for employees and contractors).</li>

            <li><strong>Client Information:</strong> Business contact details, staffing requirements, billing information.</li>

            <li><strong>Technical Information:</strong> IP address, browser type, device identifiers, and website usage data.</li>
        </div>


         <div className={styles.policyContent2}>
           <h3>2. How We Use Your Information</h3>
           <p>We use collected information for purposes including:</p>
           <li>Recruiting, evaluating, and placing candidates in job opportunities.</li>
           <li>Managing employment relationships, including payroll, benefits, and compliance.</li>
           <li>Communicating with candidates, employees, and clients.</li>
           <li>Improving our services and maintaining security of our systems.</li>
        </div>



        <div className={styles.policyContent2}>
           <h3>3. How We Share Your Information</h3>
           <p>We may share your personal information with:</p>
           <li><strong>Clients and Prospective Employers:</strong> To facilitate job placements and employment opportunities.</li>

            <li><strong>Service Providers:</strong> For payroll, benefits administration, IT support, and background checks.</li>

            <li><strong>Legal Authorities:</strong> When required by law, regulation, or legal process.</li>

            <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or business restructuring.</li>

           <p>We do not sell your personal information to third parties.</p>
        </div>




         <div className={styles.policyContent2}>
           <h3>4. Data Retention</h3>
           <p>We retain personal information for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, and resolve disputes.</p>
        </div>


         <div className={styles.policyContent2}>
           <h3>5. Data Security</h3>
           <p>We implement appropriate technical, organizational, and administrative measures to safeguard personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission or storage is completely secure.</p>
        </div>



         <div className={styles.policyContent2}>
           <h3>6. Your Rights</h3>
           <p>Depending on your jurisdiction, you may have rights to:</p>
           <li>Access, correct, or delete your personal information.</li>
           <li>Restrict or object to the processing of your data.</li>
           <li>Request data portability.</li>
           <li>Withdraw consent, where applicable.</li>

           <p>To exercise your rights, please contact us at the information below.</p>
        </div>

         <div className={styles.policyContent2}>
           <h3>Cookies and Online Tracking</h3>
           <p>Our website may use cookies and similar technologies to improve functionality, analyze usage, and personalize content. You can manage cookie preferences through your browser settings.</p>
        
        </div>


         <div className={styles.policyContent2}>
           <h3>8. International Data Transfers</h3>
           <p>If you are located outside United States, your personal information may be transferred and processed in countries with different data protection laws.</p>
        </div>

         <div className={styles.policyContent2}>
           <h3>9. Children’s Privacy</h3>
           <p>Our services are not intended for individuals under the age of 16. We do not knowingly collect personal information from children.</p>
        </div>


         <div className={styles.policyContent2}>
           <h3>10. Contact Us</h3>
           <p>If you have questions about this Privacy Policy or our data practices, please contact us:</p>

           <strong>Kaystaff LLC</strong>
           <p>info@kaystaff.com</p>
        </div>

    </div>
};