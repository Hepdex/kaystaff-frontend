import styles from "../Styles/Preloader.module.css";

export default function Preloader({bgColor}) {
  return (
    <div className={styles.loaderBg} style={{backgroundColor: bgColor}}>
  <div className={styles.loaderBox}>
    
     <div className={styles.loader}>Loading...</div>
  </div>
  </div>
  )
}
