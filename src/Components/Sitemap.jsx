import styles from "../Styles/Policy.module.css";
import { useEffect } from "react";
import { Link } from "react-router-dom";


export default function Terms(){

    useEffect(() => {
        window.scrollTo(0,0);
    }, []);

    
    return <div className={styles.policyBox}>

        <div className={styles.policyHeader}>
            <h1>Sitemap</h1>
            <p>Welcome to the Kaystaff LLC sitemap. This page provides quick access to all major sections of our website so you can easily find what you’re looking for.</p>
        </div>



         <div className={styles.policyContent2}>
           <h3>Home</h3>
           <li><Link to="/">Home</Link></li>
        </div>


        <div className={styles.policyContent2}>
           <h3>About Us</h3>
           <li><Link to="/about">About Us</Link></li>
           <li><Link to="/contact-us">Contact Us</Link></li>
        </div>


        
        <div className={styles.policyContent2}>
           <h3>Job Seekers</h3>
           <li><Link to="/find-jobs">Find Jobs</Link></li>
           <li><Link to="/submit-resume">Submit CV/Resume</Link></li>
        </div>


        <div className={styles.policyContent2}>
           <h3>Employers</h3>
           <li><Link to="/hire-talents">Hire Talent</Link></li>
           <li><Link to="/contact-us">Contact Us</Link></li>
        </div>


        <div className={styles.policyContent2}>
           <h3>Resources & Policies</h3>
           <li><Link to="/policy">Privacy Policy</Link></li>
           <li><Link to="/terms">Terms of Service</Link></li>
           <li><Link to="/accessibility">Accessibility Statement</Link></li>
           <li><Link to="/ethics">Ethics & Compliance</Link></li>
           <li><Link to="/sitemap">Sitemap</Link></li>
        </div>


        <div className={styles.policyContent2}>
           <h3>Support</h3>
           <li><Link to="/contact-us">Contact Us</Link></li>
           <li><Link to="/faq">FAQ</Link></li>
        </div>


    </div>
};