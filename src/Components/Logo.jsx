import logo from "../assets/logo3.png";
import { Link } from 'react-router-dom';
import styles from "../Styles/About.module.css";

export default function Logo({width}){
    return <div className={styles.logoBox}>
        <Link to="/">
            <img  src={logo} alt="logo" width={width}/>
        </Link>
        
    </div>
}