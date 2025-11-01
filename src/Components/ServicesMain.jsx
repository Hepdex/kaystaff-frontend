import styles from "../Styles/ServicesMain.module.css";
import serviceImg from "../assets/sev1.jpg";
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

export default function ServicesMain(){

    useEffect(() => {
        AOS.init();
        window.scrollTo(0,0);
      }, [])
    

    return <div className={styles.serviceBox}>
        
        <div className={styles.mainservBox}>
                <h2>What We Offer</h2>
                <p>Kaystaff delivers comprehensive staffing and workforce management services tailored to your business goals.</p>
        </div>


        <div className={styles.serviceBox2}>
            <div className={styles.imageBox} data-aos="fade-right">
                <img src={serviceImg} alt="service" />
            </div>

            <div className={styles.serv2Box}  data-aos="fade-left">
            
                   <div className={styles.servicesCard}>
                        <LuNetwork fontSize={60}  />
                       <div className={styles.servText}>
                         <h3>Temporary Staffing</h3>
                        <p>Agile support for short-term projects or seasonal needs.</p>
                       </div>
                </div>


                  <div className={styles.servicesCard}>
                        <MdPersonOutline fontSize={60} />
                       <div className={styles.servText}>
                         <h3>Contract-to-Hire</h3>
                <p>Try-before-you-hire model for reduced hiring risks.</p>
                       </div>
                </div>


                  <div className={styles.servicesCard}>
                      <PiUsersThree fontSize={60} />
                       <div className={styles.servText}>
                         <h3>Direct Hire Placement</h3>
                <p>We find the perfect permanent fit for your team.</p>
                       </div>
                </div>

                  <div className={styles.servicesCard}>
                      <TbHomeSearch fontSize={50} />
                       <div className={styles.servText}>
                        <h3>Executive Search</h3>
                <p>Leadership talent that drives business forward.</p>
                       </div>
                </div>

                  <div className={styles.servicesCard}>
                       <GoChecklist fontSize={60}/>
                       <div className={styles.servText}>
                       <h3>Payroll Services</h3>
                <p>We process pay for your workforce — including W-2s and 1099s.</p>
                       </div>
                </div>
                  <div className={styles.servicesCard}>
                          <BiBriefcase fontSize={60} />
                       <div className={styles.servText}>
                       <h3>RPO (Recruitment Process Outsourcing)</h3>
                <p>End-to-end hiring support as an extension of your HR team.</p>
                       </div>
                </div>
                  <div className={styles.servicesCard}>
                      <RiCustomerService2Line fontSize={60} />
                       <div className={styles.servText}>
                        <h3>Culture Consulting</h3>
                <p>Build stronger, inclusive workplaces that retain top talent.</p>
                       </div>
                </div>

                  <div className={styles.servicesCard}>
                         <HiOutlineComputerDesktop fontSize={60} />
                       <div className={styles.servText}>
                         <h3>Tech & Digital Talent Services</h3>
                <p>Specialized placements in IT, digital transformation, and tech roles.</p>
                       </div>
                </div>
            </div>


            
        </div>
    </div>
}

