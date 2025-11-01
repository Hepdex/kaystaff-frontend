import { useRef, useEffect } from "react";
import styles from "../Styles/FlagJobModal.module.css";
import useReportJob from "../Hooks/useReportJob";
import BtnLoader from "../Components/BtnLoader";
import { ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ReportModal = ({ isOpen, onClose, id }) => {
const modalRef = useRef(null);
const navigate = useNavigate();
const { reportJob, loading, error} = useReportJob();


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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const candidateID = id;
    const reason = e.target.elements.report.value.trim();
    
    await reportJob(candidateID, reason);

    e.target.reset();

    setTimeout(() => {
        onClose();
        navigate("/find-jobs");
    }, 4000);
    
  };

  return (
    <div className={styles.overlay}>
      <div ref={modalRef} className={styles.modal}>
        <h2 className={styles.title}>Report Job</h2>
        <form onSubmit={handleSubmit}>
          <textarea
            name="report"
            className={styles.textarea}
            placeholder="Describe why you are flagging this job..."
            required
          />
          <button type="submit" disabled={loading ? true : false} className={styles.button}>
            {loading ? <BtnLoader /> : "Send Report"}
          </button>
        </form>
      </div>

      <ToastContainer />
    </div>
  );
};

export default ReportModal;
