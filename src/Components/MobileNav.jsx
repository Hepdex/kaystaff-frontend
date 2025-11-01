import { NavLink, Link   } from 'react-router-dom';
import styles from "../Styles/mobileNav.module.css";
import Button from './Button';
import { IoClose } from "react-icons/io5";
import { IoSearchSharp } from "react-icons/io5";
import { GoUpload } from "react-icons/go";
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';



export default function MobileNav({setIsNav}){

    const [isHovering, setIsHovering] = useState(false);
    const navigation = useNavigate();


    function showDropDown(){
        if(isHovering){
            setIsHovering(false);
        }
        else {
            setIsHovering(true);
        }
    }

    return <>
        <div className={styles.mobileNavModal}></div>

        <div className={styles.mobileNav}>

           <div className={styles.closeMenu}>
             <IoClose fontSize={30} onClick={() => setIsNav(false)}/>
           </div>

            <div>
                <NavLink to="/" activeclassname={styles.active}>Home</NavLink>
                <NavLink to="/about" activeclassname={styles.active}>About Us</NavLink>
                <NavLink to="/services" activeclassname={styles.active}>Services</NavLink>
                <NavLink to="/hire-talents" activeclassname={styles.active}>Hire Talents</NavLink>
                <Link onClick={showDropDown}>Jobs</Link>
                 {isHovering ?   <div className={styles.dropDownNav}>
                <Link to="/find-jobs" className={styles.dropNav}>
                    <IoSearchSharp className={styles.icon1} fontSize={40} />
                    <p>Find Jobs</p>
                </Link>

                    <Link to="/submit-resume" className={styles.dropNav}>
                    <GoUpload className={styles.icon2} fontSize={40} />
                    <p>Submit CV/Resume</p>
                </Link>
            </div> : null}
                <NavLink to="/contact-us" activeclassname={styles.active}>Contact Us</NavLink>
                <div className={styles.btnMainBox}>
                    <Button value="Hire Talent" action={() => navigation("hire-talents")} />
                </div>
            </div>
        </div>
    </>
}