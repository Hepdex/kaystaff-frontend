import styles from "../Styles/Expertise.module.css";
import { MdOutlineHealthAndSafety } from "react-icons/md";
import { MdAttachMoney  } from "react-icons/md";
import { HiOutlineDesktopComputer } from "react-icons/hi";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { RiCustomerService2Line } from "react-icons/ri";

export default function Expertise(){
    return <div className={styles.expertiseBox}>
        <div className={styles.expertiseHead}>
            <h2>Industry Expertise</h2>
             <p>We serve a wide range of industries with proven placements and workforce</p>
        </div>

        <div className={styles.expertiseContent}>
            <div className={styles.expertiseCard} data-aos="fade-up">
                <MdOutlineHealthAndSafety  fontSize={50} />
                <p>Healthcare</p>
            </div>
            <div className={styles.expertiseCard} data-aos="fade-up">
                <HiOutlineDesktopComputer fontSize={50} />
                <p>Information Technology</p>
            </div>
            <div className={styles.expertiseCard} data-aos="fade-up">
                <MdAttachMoney fontSize={50} />
                <p>Finance & Accounting</p>
            </div>
            <div className={styles.expertiseCard} data-aos="fade-up">
                <MdOutlineAdminPanelSettings fontSize={50} />
                <p>Administrative & Clerical</p>
            </div>
            <div className={styles.expertiseCard} data-aos="fade-up">
                <RiCustomerService2Line fontSize={50} />
                <p>Customer Service & Call Centers</p>
            </div>
        </div>
    </div>
}


