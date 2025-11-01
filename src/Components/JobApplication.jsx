import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import styles from "../Styles/Resume.module.css";
import Header from "./Header";
import Footer from "../Components/Footer";
import { GoUpload } from "react-icons/go";
import Button from "./Button";
import useApplyJob from "../Hooks/useApplyJob";
import { ToastContainer } from "react-toastify";
import BtnLoader from "./BtnLoader";
import api from "../Hooks/Api";



export default function JobApplication(){


    const {id} = useParams();

    const {applyJob, loading} = useApplyJob();

    const [jobDetails, setJobDetails] = useState();
    const [loading2, setLoading2] = useState(true);
     const [error, setError] = useState();
    
    useEffect(() => {
         const getJobDetails = async () => {
            try {
              const response = await api.get(`/jobs/${id}`);
              setJobDetails(response.data);
              setLoading2(false);
              console.log(response.data);
            } catch (err) {
              setError(err.response?.data?.message || "Failed to load candidates");
            } finally {
              setLoading2(false);
            }
        };
        getJobDetails();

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
        formData.append("jobID", id); 
        formData.append("firstName", e.target.elements.firstName.value); 
        formData.append("lastName", e.target.elements.lastName.value);
        formData.append("email", e.target.elements.email.value);
        formData.append("phoneNumber", e.target.elements.phoneNumber.value);
        formData.append("location", e.target.elements.location.value);
        formData.append("referral", e.target.elements.referral.value);
        formData.append("resume", fileInputRef.current.files[0]);

        await applyJob(formData);
        e.target.reset();
    };



   return  <div className={styles.resumeBox}>
        <Header />
        <div className={styles.resumeInfoBox}>
            <div className={styles.head}>
                <h1>Apply for {!loading2 ? jobDetails.jobTitle : null }</h1>
                <p>Please fill the form below and submit your CV/Resume to  apply for this role.</p>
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