import styles from "../Styles/Policy.module.css";
import { useEffect } from "react";

export default function Accessibility(){

    useEffect(() => {
        window.scrollTo(0,0);
    }, []);
    
    return <div className={styles.policyBox}>

        <div className={styles.policyHeader}>
            <h1>Accessibility Statement</h1>
            <p>Effective Date: 16/09/2025</p>
            <p className={styles.pBottom}>Last Updated: 16/09/2025</p>
        </div>


        <div className={styles.policyContent1}>
            <p>At Kaystaff LLC, we are committed to ensuring that our website, services, and resources are accessible to all individuals, including people with disabilities. We believe that everyone should have equal access to job opportunities, staffing solutions, and the information we provide.</p>
        </div>



         <div className={styles.policyContent2}>
           <h3>Our Commitment</h3>
           <p>We strive to follow the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA, a set of internationally recognized standards for making digital content accessible. Our ongoing efforts include:</p>
           <li>Designing pages that are compatible with assistive technologies such as screen readers.</li>
           <li>Supporting navigation by keyboard for users who cannot use a mouse.</li>
           <li>Maintaining appropriate color contrast for readability.</li>
           <li>Providing descriptive alternative text for meaningful images.</li>
           <li>Using clear and consistent headings, labels, and instructions.</li>
        </div>



        <div className={styles.policyContent2}>
           <h3>Ongoing Efforts</h3>
           <p>Accessibility is an ongoing process. We regularly review our website and digital platforms to identify and address barriers to access. Some documents or third-party integrations may not yet be fully accessible, but we are working toward improvements.</p>
        </div>


         <div className={styles.policyContent2}>
           <h3>Alternative Access</h3>
           <p>If you experience difficulty accessing information on our website, we are happy to provide materials in alternative formats, such as:</p>

            <li>Large print</li>
            <li>Plain text documents</li>
            <li>Verbal communication over the phone</li>
        </div>


         <div className={styles.policyContent2}>
           <h3>Feedback & Assistance</h3>
           <p>We welcome your feedback on our accessibility efforts. If you encounter any accessibility barriers or need assistance, please contact us:</p>

            <strong>Kaystaff LLC</strong>
           <p>info@kaystaff.com</p>

           <p>We aim to respond to accessibility-related requests within 2-3 working days.</p>
        </div>


         <div className={styles.policyContent2}>
           <h3>Accessibility Beyond Our Website</h3>
           <p>While we strive to make our own content accessible, our website may include links to third-party platforms (such as job boards or client systems) that we do not control. We encourage those providers to adopt accessible practices, but cannot guarantee their compliance.</p>

        </div>


         

    </div>
};