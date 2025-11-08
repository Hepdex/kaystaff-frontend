import styles from "../Styles/DropdownModal.module.css";
import { CiBoxList } from "react-icons/ci";
import { GoTrash } from "react-icons/go";

export default function MessageDropdown({setShowDropdown, handleShowMessage, setIsDel}) {
  return (
    <div className={styles.dropBox} onMouseLeave={() => setShowDropdown()}>    
        <div className={styles.dropCard} onClick={handleShowMessage}>
            <div className={styles.dropIcon}>
                <CiBoxList />
            </div>

            <div className={styles.dropText}>
                <p>View Message</p>
            </div>
        </div>


         <div className={styles.dropCard} onClick={() => setIsDel(true)}>
            <div className={styles.dropIcon}>
                <GoTrash />
            </div>

            <div className={styles.dropText}>
                <p>Delete Message</p>
            </div>
        </div>
    </div>
  )
}
