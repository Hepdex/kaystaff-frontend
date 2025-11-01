import styles from "../Styles/Button.module.css";

export default function Button({value, action, type}){
    return <div>
        <button className={styles.button} type={type} onClick={action}>
        {value}
        </button>
    </div>
}