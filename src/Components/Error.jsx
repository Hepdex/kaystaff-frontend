import styles from "../Styles/Error.module.css";
import { BsBox } from "react-icons/bs";
import { FiRefreshCcw } from "react-icons/fi";

export default function Error({refresh, rText, msg}) {
  return (
    <div className={styles.errorBox}> 
        <BsBox fontSize={80} />
        <p>{msg}</p>
       {refresh ?  <button onClick={() => window.location.reload()}> <FiRefreshCcw /> {rText}</button> : null}
    </div>
  )
}
