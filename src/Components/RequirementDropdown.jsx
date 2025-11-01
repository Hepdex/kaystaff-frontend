import styles from "../Styles/DropdownModal.module.css";
import { CiBoxList } from "react-icons/ci";
import { GoTrash } from "react-icons/go";

export default function RequirementsDropdown({setShowDropdown}) {
  return (
    <div className={styles.dropBox} onMouseLeave={() => setShowDropdown()}>    
        <div className={styles.dropCard}>
            <div className={styles.dropIcon}>
                <CiBoxList />
            </div>

            <div className={styles.dropText}>
                <p>View Requirement</p>
            </div>
        </div>


         <div className={styles.dropCard}>
            <div className={styles.dropIcon}>
                <GoTrash />
            </div>

            <div className={styles.dropText}>
                <p>Delete</p>
            </div>
        </div>
    </div>
  )
}
