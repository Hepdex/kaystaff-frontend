import styles from "../Styles/Contact.module.css"
import 'aos/dist/aos.css';
import useContactUs from "../Hooks/useContact";
import BtnLoader from "../Components/BtnLoader";
import { ToastContainer } from "react-toastify";
import { useEffect } from "react";

export default function Contact(){
       useEffect( () => {
            window.scrollTo(0,0);
        []});

        const {contactUs, loading, error} = useContactUs();

        const handleContactSubmit  = async (e) => {
            e.preventDefault();

            const fullName = e.target.elements.fullName.value;
            const email = e.target.elements.email.value;
            const companyName = e.target.elements.companyName.value;
            const phoneNumber = e.target.elements.phoneNumber.value;
            const message = e.target.elements.message.value;
            const iam = e.target.elements.iam.value;
            const location = e.target.elements.location.value;

            await contactUs(fullName, email, companyName, phoneNumber, message, iam, location);

            e.target.reset();
        }
        
    return <div>
        <div className={styles.mainContactBox}>
        <div className={styles.infoBox}>
            <h2>Contact a Recruiter <br /> for Opportunities <br /> That Fit You</h2>
            <p>At Kaystaff, we take a people-first approach to staffing. Whether
            you’re an employer seeking top talent or a professional looking
            for your next opportunity, we’re here to help. Fill out the form
            below and our team will get back to you shortly.</p>
        </div>


        <form className={styles.formBox} onSubmit={handleContactSubmit}>
            <h2>Let’s Connect</h2>
            <p>We look forward to hearing from you.</p>

            <div className={styles.inpBox}>
                <div className={styles.mainInput1}>
                    <label>First Name <span>(Required)</span></label>
                    <input type="text" name="fullName" required />
                </div>

                  <div className={styles.mainInput1}>
                    <label>Last Name <span>(Required)</span></label>
                    <input type="text" name="lastName" required />
                </div>
            </div> 

             <div className={styles.inpBox}>
                <div className={styles.mainInput1}>
                    <label>Email  <span>(Required)</span></label>
                    <input type="email" name="email" required />
                </div>

                <div className={styles.mainInput1}>
                    <label>Phone <span>(Required)</span></label>
                    <input type="text" name="phoneNumber" required />
                </div>
            </div> 



            <div className={styles.inpBox2}>
                 <div className={styles.mainInput22}>
                    <label htmlFor="">I am a:</label>
                    <div className={styles.radioBox}>
                        <div className={styles.radioItems}> 
                            <input type="radio" id="option1" value="Business" name="iam" />
                            <label htmlFor="option1">Business</label>
                        </div>

                         <div className={styles.radioItems}>
                            <input type="radio" id="option2" value="Job Seeker"  name="iam" />
                            <label htmlFor="option2">Job Seeker</label>
                        </div>

                        <div className={styles.radioItems}>
                            <input type="radio" id="option3" value="Other" name="iam"/>
                            <label htmlFor="option3">Other</label>
                        </div>
                    </div>
                </div>
            </div>


            <div className={styles.inpBox2}>
                 <div className={styles.mainInput}>
                    <label>Company name (optional)</label>
                    <input type="text" name="companyName" required />
                </div>
            </div>


            <div className={styles.inpBox2}>
                 <div className={styles.mainInput}>
                    <label>City, State <span>(Required)</span></label>
                    <input type="text" name="location" required />
                </div>
            </div>

            <div className={styles.inpBox2}>
                 <div className={styles.mainInput}>
                    <label>Tell us a bit more</label>
                    <textarea type="text" name="message" required></textarea>
                </div>
            </div>

            <div className={styles.btnBox}>
                <button disabled={loading ? true : false}>{loading ?  <BtnLoader loaderText="Sending..." /> : "Send Message"}</button>
            </div>
        </form>
    </div>

<ToastContainer />

  
    </div>
}