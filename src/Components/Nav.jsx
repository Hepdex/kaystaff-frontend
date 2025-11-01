import styles from "../Styles/Nav.module.css";
import { useState } from "react";
import { NavLink  } from 'react-router-dom';
import { Link } from "react-router-dom";
import { IoSearchSharp } from "react-icons/io5";
import { GoUpload } from "react-icons/go";


export default function Nav(){
  const [isHovering, setIsHovering] = useState(false);

    return <nav className={styles.nav}>
       <div className={styles.navBox}>
        <NavLink to="/" activeclassname={styles.active}>Home</NavLink>
        <NavLink to="/about" activeclassname={styles.active}>About Us</NavLink>
        <NavLink to="/services" activeclassname={styles.active}>Services</NavLink>
        <NavLink to="/hire-talents" activeclassname={styles.active}>Hire Talent</NavLink>
        <NavLink to="/find-jobs" activeclassname={styles.active} onMouseEnter={() => setIsHovering(true)}>Jobs</NavLink>
        <NavLink to="/contact-us" activeclassname={styles.active}>Contact Us</NavLink>
       </div>

     {isHovering ?   <div className={styles.dropDownNav} onMouseLeave={() => setIsHovering(false)}>
          <Link to="/find-jobs" className={styles.dropNav}>
            <IoSearchSharp className={styles.icon1} fontSize={40} />
            <p>Find Jobs</p>
          </Link>

            <Link to="/submit-resume" className={styles.dropNav}>
            <GoUpload className={styles.icon2} fontSize={40} />
            <p>Submit CV/Resume</p>
          </Link>
       </div> : null}
    </nav>
}