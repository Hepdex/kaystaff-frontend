import styles from "../Styles/Login.module.css";
import Logo from "../Components/Logo";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import useLogin from "../Hooks/useLogin";
import { FiEyeOff } from "react-icons/fi";
import { FiEye } from "react-icons/fi";
import { ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";


export default function LoginAdmin(){
    const navigate = useNavigate();
    
    useEffect(() => {
        const token = localStorage.getItem("token");
        if(token){
            navigate("/dashboard");
        }
    }, [])
   

    const [passIcon, setPassIcon] = useState(true);
    const { login, loading} = useLogin();

   
    const submitFormHandler = async (e) => {
        e.preventDefault();

        const email = e.target.elements.email.value;
        const password = e.target.elements.password.value;

        await login(email, password);
    };

    

    return <div className={styles.loginBox}>
        <form action="#" className={styles.loginForm}  onSubmit={submitFormHandler}>
           <div className={styles.logo}>
             <Logo width={145} />
           </div>

            <div className={styles.mainBox}>
                <h2>Admin Login</h2>
            </div>

            <div className={styles.inpBox}>
                <label htmlFor="">Email address</label>
                <input type="email" placeholder="Enter email address" name="email" required />
            </div>


            <div className={styles.inpBox}>
                <label htmlFor="">Password</label>
                <input type={passIcon ? "password" : "text"} placeholder="Enter password" name="password" required />
                {passIcon ? <FiEyeOff className={styles.passIcon} onClick={() => setPassIcon(false)} /> : <FiEye className={styles.passIcon} onClick={() => setPassIcon(true)} />}
            </div>


            <div className={styles.inpBox}>
                <Link>Forgot Password?</Link>
            </div>


            <div className={styles.inpBox}>
               <button disabled={loading ? true : false}> {loading ? <div className={styles.loader}>Loading...</div> : "Login"}</button>
            </div>
            
        </form>

        <ToastContainer />
    </div>
}