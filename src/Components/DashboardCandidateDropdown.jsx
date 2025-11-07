import styles from "../Styles/DropdownModal.module.css";
import { CiEdit } from "react-icons/ci";
import { CiBoxList } from "react-icons/ci";
import { GoTrash } from "react-icons/go";

export default function DashboardCandidateDropdown({setShowDropdown, viewC, delCandidate, shortList}) {
  return (
    <div className={styles.dropBox} onMouseLeave={() => setShowDropdown()}>    
        <div className={styles.dropCard} onClick={viewC}>
            <div className={styles.dropIcon}>
                <CiBoxList />
            </div>

            <div className={styles.dropText}>
                <p>View Candidate</p>
            </div>
        </div>

        <div className={styles.dropCard} onClick={shortList}>
            <div className={styles.dropIcon} >
                <CiEdit />
            </div>

            <div className={styles.dropText}>
                <p>Shortist Candidate</p>
            </div>
        </div>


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
