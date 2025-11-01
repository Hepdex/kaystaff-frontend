import React, { useEffect, useRef } from "react";
import styles from "../Styles/CandidateModal.module.css";

const CandidateModal = ({ isOpen, onClose, candidate }) => {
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
    candidate?.firstName?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className={styles.overlay}>
      <div ref={modalRef} className={styles.modal}>
        <div className={styles.avatarSection}>
          <div className={styles.avatar}>{firstLetter}</div>
        </div>

        <div className={styles.info}>
          <div className={styles.row}>
            <span className={styles.label}>First Name</span>
            <p>{candidate?.firstName || "-"}</p>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Last Name</span>
            <p>{candidate?.lastName || "-"}</p>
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
            <span className={styles.label}>Location</span>
            <p>{candidate?.location || "-"}</p>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Referal Avenue</span>
            <p>{candidate?.referral || "-"}</p>
          </div>
        </div>

        <div className={styles.footer}>
          <a href={candidate?.resume || ""}
            className={styles.resumeBtn}
            target="_blank"
          >
            View Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default CandidateModal;
