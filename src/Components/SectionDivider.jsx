import styles from "../Styles/SectionDivicer.module.css";
import { IoSearchOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";


export default function SectionDivider({value1, value2, search}){

    const navigation = useNavigate();
    
    return <div className={styles.sectionBox}>
        <h1>{value1}</h1>
        <p>{value2}</p>


       {search ?  <div className={styles.mainInp}>
            <div className={styles.inpBox}>
                <input type="text" placeholder="Job role or Keyword" />
            </div>

            <div className={styles.inpBox2}>
                <input type="text" placeholder="City or Zip/Postal Code" />
            </div>

             <div className={styles.inpBox}>
               <button onClick={() => navigation("/jobs")}><IoSearchOutline fontSize={22} /> Search</button>
            </div>
        </div> : null}

    </div>
}