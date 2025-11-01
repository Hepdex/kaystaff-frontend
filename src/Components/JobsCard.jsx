import styles from "../Styles/RemoteJobs.module.css";
import { RiShareForwardLine } from "react-icons/ri";
import { IoPaperPlaneOutline } from "react-icons/io5";
import { MdOutlineRadioButtonChecked } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export default function JobsCard({title, active, minPrice, maxPrice, currency, description, id}){

  const navigate = useNavigate();

  const convertCurrency = (amt) => {
      let newCurrancy = new Intl.NumberFormat('en-US',
        { 
        style: 'currency', 
        currency: currency,
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(amt);


      if (amt >= 1000) {
        return (amt / 1000).toFixed(1).replace(/\.0$/, "") + "K";
        }
    
        return newCurrancy;
  };


  function truncateText(text, maxLength) {
  return text.length > maxLength ? text.slice(0, maxLength) + "…" : text;
}
    
    return   <div className={styles.mainSearch}>
                <div className={styles.mainContent}>
                    <p>{ convertCurrency(minPrice)} - {convertCurrency(maxPrice)} ({currency}) </p>

                    <div className={styles.boxMain}>
                        <p><RiShareForwardLine fill="001a4c" /> Share</p>
                        <p onClick={() => navigate(`/job-detail/${id}`)}><IoPaperPlaneOutline fill="green" /> Apply</p>
                    </div>
                </div>
                
                <div className={styles.nameBox}>
                    <h4 className={styles.nameInfo}>{title} 
                        {active ? <div className={styles.openBox}>
                            <MdOutlineRadioButtonChecked fill="green" />
                        </div> : null}
                    </h4>

                    <p className={styles.descText}>{truncateText(description, 220)}</p>
                </div>

    
                <button className={styles.btn} onClick={() => navigate(`/job-detail/${id}`)}>View job</button>

            </div>
}

