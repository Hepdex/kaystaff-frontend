import { useEffect, useState, useRef } from "react";
import styles from "../Styles/Resume.module.css";
import Header from "./Header";
import Footer from "../Components/Footer";
import { GoUpload } from "react-icons/go";
import Button from "./Button";
import useSubmitResume from "../Hooks/useSubmitResume";
import { ToastContainer } from "react-toastify";
import BtnLoader from "./BtnLoader";

export default function Resume(){


    const {submitResume, loading} = useSubmitResume();
    
    useEffect(() => {
        window.scrollTo(0,0);
    }, [])
    
    const [filename, setfilename] = useState("Upload CV | Resume");
    const fileInputRef = useRef();

    const clickFileInput = () => {
        fileInputRef.current.click();
    }

    const handleFileChange = () => {
        const file = fileInputRef.current.files[0];
        if(file){
            setfilename(file.name);
        }
    }


    const submitHandler = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("firstName", e.target.elements.firstName.value); 
        formData.append("lastName", e.target.elements.lastName.value);
        formData.append("email", e.target.elements.email.value);
        formData.append("phoneNumber", e.target.elements.phoneNumber.value);
        formData.append("location", e.target.elements.location.value);
        formData.append("referral", e.target.elements.referral.value);
        formData.append("resume", fileInputRef.current.files[0]);

        await submitResume(formData);
        e.target.reset();
    };


    

   return  <div className={styles.resumeBox}>
        <Header />
        <div className={styles.resumeInfoBox}>
            <div className={styles.head}>
                <h1>Get Started with Your Job Search</h1>
                <p>Submit your CV/Resume to create an online profile to receive job alerts and apply <br /> for roles. Follow these simple  steps to begin your job search.</p>
            </div>

            <div className={styles.subText}>
                <h3>SUBMIT YOUR CV/RESUME</h3>
            </div>

            <form className={styles.formBox} onSubmit={submitHandler}>
               <div className={styles.uploadBox}>
                 <div className={styles.upBox}>
                    <GoUpload fontSize={45}/>
                    <p>{filename}</p>
                </div>

                <input type="file" name="resume" onChange={handleFileChange}  ref={fileInputRef} hidden/>

                <Button value="Browse" type="button" action={clickFileInput}  />
               </div>

               <div className={styles.formInp}>
                    <label>First name</label>
                    <input type="text" placeholder="Enter your first name" name="firstName" />
               </div>

                <div className={styles.formInp}>
                    <label>Last name</label>
                    <input type="text" placeholder="Enter your last name" name="lastName" />
               </div>

                <div className={styles.formInp}>
                    <label>Email</label>
                    <input type="text" placeholder="Enter your email address" name="email" />
               </div>


                <div className={styles.formInp}>
                    <label>Phone number</label>
                    <input type="text" placeholder="Eg. +44 7282891892" name="phoneNumber" />
               </div>

                <div className={styles.formInp}>
                    <label>Location</label>
                    <input type="text" placeholder="Enter your location" name="location" />
               </div>

                <div className={styles.formInp}>
                    <label>How did you hear about us?</label>
                    <select name="referral">
                        <option value="Blog/Article">Blog/Article</option>
                        <option value="Careers Fair">Careers Fair</option>
                        <option value="Event">Event</option>
                        <option value="Facebook">Facebook</option>
                        <option value="Headhunted">Headhunted</option>
                        <option value="Instagram">Instagram</option>
                        <option value="Job Board">Job Board</option>
                        <option value="Linkedin">Linkedin</option>
                    </select>
               </div>

               <div className={styles.btnBox}>
                    <button disabled={loading ? true : false}>{loading ? <BtnLoader loaderText="Submitting..." /> : "Submit CV"}</button>
               </div>
            </form>
        </div>


        <Footer />

        <ToastContainer />


    </div>
}