import styles from "../Styles/DropdownModal.module.css";
import { CiBoxList } from "react-icons/ci";


export default function ApplicationDropdown({setShowDropdown}) {
  return (
    <div className={styles.dropBox} onMouseLeave={() => setShowDropdown()}>    
        <div className={styles.dropCard}>
            <div className={styles.dropIcon}>
                <CiBoxList />
            </div>

            <div className={styles.dropText}>
                <p>View Applicant</p>
            </div>
        </div>

    </div>
  )
}
