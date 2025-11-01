import styles from "../Styles/Services.module.css";
import { LuNetwork } from "react-icons/lu";
import { MdPersonOutline } from "react-icons/md";
import { PiUsersThree } from "react-icons/pi";
import { TbHomeSearch } from "react-icons/tb";
import { GoChecklist } from "react-icons/go";
import { BiBriefcase } from "react-icons/bi";
import { RiCustomerService2Line } from "react-icons/ri";
import { HiOutlineComputerDesktop } from "react-icons/hi2";
import { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';


export default function Services(){

    useEffect(() => {
        AOS.init();
        window.scrollTo(0,0);
      }, [])


    return <div className={styles.servicesBox}>
        <div className={styles.serviceHead}>
             <h2>What We Offer</h2>
             <p>Kaystaff delivers comprehensive staffing and workforce management services tailored to your business goals.</p>
        </div>

        <div className={styles.servicesCardBox}>
           <div className={styles.servicesCard} data-aos="fade-up">
                <LuNetwork fontSize={50} />
                <h3>Temporary Staffing</h3>
                <p>Agile support for short-term projects or seasonal needs.</p>
            </div>
           <div className={styles.servicesCard} data-aos="fade-up">
                <MdPersonOutline fontSize={50} />
                <h3>Contract-to-Hire</h3>
                <p>Try-before-you-hire model for reduced hiring risks.</p>
            </div>
           <div className={styles.servicesCard} data-aos="fade-up">
                <PiUsersThree fontSize={50} />
                <h3>Direct Hire Placement</h3>
                <p>We find the perfect permanent fit for your team.</p>
            </div>
           <div className={styles.servicesCard} data-aos="fade-up">
                <TbHomeSearch fontSize={50} />
                <h3>Executive Search</h3>
                <p>Leadership talent that drives business forward.</p>
            </div>
           <div className={styles.servicesCard} data-aos="fade-up">
                <GoChecklist fontSize={50}/>
                <h3>Payroll Services</h3>
                <p>We process pay for your workforce — including W-2s and 1099s.</p>
            </div>
           <div className={styles.servicesCard} data-aos="fade-up">
                <BiBriefcase fontSize={50} />
                <h3>RPO (Recruitment Process Outsourcing)</h3>
                <p>End-to-end hiring support as an extension of your HR team.</p>
            </div>
           <div className={styles.servicesCard} data-aos="fade-up">
                <RiCustomerService2Line fontSize={50} />
                <h3>Culture Consulting</h3>
                <p>Build stronger, inclusive workplaces that retain top talent.</p>
            </div>
           <div className={styles.servicesCard} data-aos="fade-up">
                <HiOutlineComputerDesktop fontSize={50} />
                <h3>Tech & Digital Talent Services</h3>
                <p>Specialized placements in IT, digital transformation, and tech roles.</p>
            </div>
        </div>
    </div>
}