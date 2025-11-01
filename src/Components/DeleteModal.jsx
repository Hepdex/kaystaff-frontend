import { useEffect, useRef } from "react";
import styles from "../Styles/DeleteModal.module.css";

const DeleteModal = ({ isOpen, onClose, deleteCandidates, type }) => {
  const modalRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div ref={modalRef} className={styles.modal}>
        <h2 className={styles.title}>Delete Job</h2>
        <p className={styles.message}>
          Are you sure you want to {type}?
        </p>

        <div className={styles.buttons}>
          <button className={styles.cancelBtn} onClick={onClose}>
            Cancel
          </button>
          <button className={styles.deleteBtn} onClick={deleteCandidates}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
