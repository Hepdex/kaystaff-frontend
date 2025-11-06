import styles from "../Styles/DropdownModal.module.css";
import { GoTrash } from "react-icons/go";

export default function AdminDeleteDropdown({setShowDropdown, delCandidate}) {
  return (
    <div className={styles.dropBox} onMouseLeave={() => setShowDropdown()}>    
       
         <div className={styles.dropCard} onClick={delCandidate}>
            <div className={styles.dropIcon}>
                <GoTrash />
            </div>

            <div className={styles.dropText}>
                <p>Delete Candidate</p>
            </div>
        </div>
    </div>
  )
}
