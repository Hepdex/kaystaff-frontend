import styles from "../Styles/DashJobs.module.css";
import useGetMessages from "../Hooks/useGetMessages";
import MessageDropdown from "./MessageDropdown";
import { useState, useEffect } from "react";
import MessagesModal from "./MssagesModal";
import useReadMessages from "../Hooks/useReadMessage";
import useDeleteMessages from "../Hooks/useDeleteMessage";
import DeleteModal from "../Components/DeleteModal";
import Preloader from "../Components/Preloader";


export default function DashboardMessages() {
    
    const { messages, refreshMessages, loading} = useGetMessages();
    const { deleteMessage} = useDeleteMessages();
    const { readMessage} = useReadMessages();
    const [show, setShow] = useState(false);
    const [info, setInfo] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isDel, setIsDel] = useState(false);
    const [loading2, setLoading2] = useState(false);
    const [isToggled, setIsToggled] = useState(false);

    useEffect(() => {
      refreshMessages();
    }, [isOpen, isToggled])

    const showDropdown = async (info) => {
      setShow(true);
      setInfo(info);
    };

    const handleShowMessage = async (info) => {
      setIsOpen(true);
      setInfo(info);
      await readMessage(info.id);
    };

    const deleteMessages = async (info) => {
      setIsDel(false);
      setLoading2(true);
      
      await deleteMessage(info.id)
      .then(() => {
        setLoading2(false);
        setIsToggled(!isToggled);
      })
    }
  
    if(loading){
        return <div>Loading..</div>
    }

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Messages</h1>
          <p className={styles.subtitle}>View all messages from contact us page.</p>
        </div>
        <p className={styles.breadcrumb}>
          Home <span>&gt;</span> Messages
        </p>
      </div>


      {/* Filter Buttons */}
      <div className={styles.filterBar}>
        <div className={styles.filterTabs}>
          <button className={`${styles.tab} ${styles.active}`}>All Messages ({messages.length})</button>
        </div>
      </div>


      {/* Jobs Table */}
      <div className={styles.tableContainer}>
        <div className={styles.tableHeader}>
          <span>FULL NAME</span>
          <span>STATUS</span>
           <span>EMAIL</span>
          <span>COMPANY</span>
          <span>MESSAGE</span>
        </div>

        {show ? <MessageDropdown 
        setShowDropdown={() => setShow(false)} 
        handleShowMessage={() => handleShowMessage(info)}
        setIsDel={setIsDel}
        /> : null}

          
          {isOpen ? <MessagesModal 
          isOpen={isOpen} 
          onClose={() => setIsOpen(false)}
          candidate={info}
          /> 
          : null}

          <DeleteModal 
          isOpen={isDel} 
          type="delete this message"
          onClose={() => setIsDel(false)}
          deleteCandidates={() => deleteMessages(info)}
           />

        
        {messages.map((message, idx) => (
          <div key={idx}>
            <div className={styles.tableRow} onClick={() => handleShowMessage(message)}>
              <div className={styles.jobInfo}>
              <p className={styles.jobTitle}>{message.fullName}</p>
              <p className={styles.jobMeta}>
                {message.location} • {message.iam}
              </p>
            </div>

            <div className={styles.jobStatus}>
              <span className={styles.dot}></span> {message.status}
            </div>

            <div className={styles.jobApps}>{message.email}</div>
            <div className={styles.jobDept}>{message.companyName}</div>
            <div className={styles.jobDept}>{message.message}</div>
            </div>
           
            <div className={styles.more} onClick={() => showDropdown(message)}>⋯</div>
          </div>
          ))}

          {loading2 ? <Preloader /> : null}
          
      </div>
    </div>
  );
}
