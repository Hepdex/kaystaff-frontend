import styles from "../Styles/Footer.module.css";
import logo2 from "../assets/logo-white2.png"
import { FaFacebook } from "react-icons/fa";
import { RiInstagramFill  } from "react-icons/ri";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { Link } from 'react-router-dom';

export default function Footer(){
    return <div className={styles.footer}>
        <div className={styles.logoFoot}>
            <img src={logo2} alt="logo" width={145} />
        </div>

         <div className={styles.linkBox}>
            <Link to="/">Home</Link>
            <Link to="/submit-resume">Submit Resume</Link>
            <Link to="/hire-talents">Hire Talent</Link>
            <Link to="/find-jobs">Find Jobs</Link>
            <Link to="/contact-us">Support</Link>
        </div>

        <div className={styles.linkBox}>
            <Link to="/policy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
            <Link to="/accessibility">Accessibility</Link>
            <Link to="/ethics">Ethics & Compliance</Link>
            <Link to="/sitemap">Sitemap</Link>
        </div>

        <div className={styles.linkBox}>
            <Link to="/services">Services</Link>
            <Link to="/contact-us">Contact Us</Link>
            <Link to="/about">About Us</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/career">Career</Link>
        </div>

       
        <div className={styles.iconBox}>
            <a href="https://www.facebook.com/profile.php?id=61582561282294"><FaFacebook /></a>
            <a href="https://www.instagram.com/kaystaff_llc/"><RiInstagramFill /></a>
            <a href="https://x.com/kaystaff_llc"><FaXTwitter  /></a>
            <a href="https://www.linkedin.com/company/kaystaff/?viewAsMember=true"><FaLinkedin   /></a>
        </div>
    </div>
}