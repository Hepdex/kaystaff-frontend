import styles from "../Styles/BtnLoader.module.css";

export default function BtnLoader({loaderText}){
    return <div className={styles.loaderMain}>
        <div className={styles.loader}>Loading...</div>
        <p>{loaderText}</p>
    </div>
}
