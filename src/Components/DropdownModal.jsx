import styles from "../Styles/DropdownModal.module.css";
import { CiEdit } from "react-icons/ci";
import { CiBoxList } from "react-icons/ci";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { GoTrash } from "react-icons/go";

export default function DropdownModal({setShowDropdown, active, setIsOpen, viewJob, toggleJobActive, editJob }) {
  return (
    <div className={styles.dropBox} onMouseLeave={() => setShowDropdown()}>    
        <div className={styles.dropCard} onClick={viewJob}>
            <div className={styles.dropIcon}>
                <CiBoxList />
            </div>

            <div className={styles.dropText}>
                <p>View Job</p>
            </div>
        </div>

        <div className={styles.dropCard} onClick={editJob}>
            <div className={styles.dropIcon}>
                <CiEdit />
            </div>

            <div className={styles.dropText}>
                <p>Edit Job</p>
            </div>
        </div>

         <div className={styles.dropCard} onClick={toggleJobActive}>
            <div className={styles.dropIcon}>
                <IoCheckmarkCircleOutline />
            </div>

            <div className={styles.dropText}>
                <p>{active.active == false? "Open Job" : "Close Job"}</p>
            </div>
        </div>

         <div className={styles.dropCard} onClick={setIsOpen}>
            <div className={styles.dropIcon}>
                <GoTrash />
            </div>

            <div className={styles.dropText}>
                <p>Delete Job</p>
            </div>
        </div>
    </div>
  )
}
