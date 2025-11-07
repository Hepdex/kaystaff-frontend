import styles from "../Styles/SectionDivicer.module.css";
import { IoSearchOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

export default function SectionDivider({value1, value2, search, setSearchJobTitle, setSearchCountry, handleJobSearch}){

    const navigation = useNavigate();
    
    return <div className={styles.sectionBox}>
        <h1>{value1}</h1>
        <p>{value2}</p>


       {search ?  <form className={styles.mainInp} onSubmit={handleJobSearch}>
            <div className={styles.inpBox}>
                <input type="text" placeholder="Job role or Keyword" required onChange={(e) => setSearchJobTitle(e.target.value)} />
            </div>

            <div className={styles.inpBox2}>
                <input type="text" placeholder="City or Zip/Postal Code" onChange={(e) => setSearchCountry(e.target.value)} />
            </div>

             <div className={styles.inpBox}>
               <button><IoSearchOutline fontSize={22} /> Search</button>
            </div>
        </form> : null}

    </div>
}