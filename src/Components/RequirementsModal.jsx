import React, { useEffect, useRef } from "react";
import styles from "../Styles/CandidateModal.module.css";

const RequirementsModal = ({ isOpen, onClose, candidate }) => {
  const modalRef = useRef(null);

  // Close modal when clicking outside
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

  // Extract first letter for avatar
  const firstLetter =
    candidate?.fullName?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className={styles.overlay}>
      <div ref={modalRef} className={styles.modal}>
        <div className={styles.avatarSection}>
          <div className={styles.avatar}>{firstLetter}</div>
        </div>

        <div className={styles.info}>
          <div className={styles.row}>
            <span className={styles.label}>Full Name</span>
            <p>{candidate?.fullName || "-"}</p>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Company Name</span>
            <p>{candidate?.companyName || "-"}</p>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Job Title</span>
            <p>{candidate?.jobTitle || "-"}</p>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Phone Number</span>
            <p>{candidate?.phoneNumber || "No description provided."}</p>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Email address</span>
            <p>{candidate?.email || "-"}</p>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Service</span>
            <p>{candidate?.service || "-"}</p>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Specialty</span>
            <p>{candidate?.specialty || "-"}</p>
          </div>

           <div className={styles.row}>
            <span className={styles.label}>Description</span>
            <p>{candidate?.description || "-"}</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RequirementsModal;
