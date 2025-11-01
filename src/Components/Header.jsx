import styles from "../Styles/Header.module.css";
import Logo from "./Logo";
import Nav from "./Nav";
import Button from "./Button";
import { RiMenu3Fill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import MobileNav from "./MobileNav";
import { useState } from "react";

export default function Header(){

    const navigate = useNavigate();
    const [isNav, setIsNav] = useState(false);
    

    return <div className={styles.header}>
        <Logo width={150}/>
        <Nav />
        <Button value="Hire Talent" action={() => navigate("/hire-talents")} />
        <RiMenu3Fill className={styles.menuIcon} fontSize={30} onClick={() => setIsNav(true)}/>

        {isNav ? <MobileNav setIsNav={setIsNav} /> : null}
        
    </div>
}