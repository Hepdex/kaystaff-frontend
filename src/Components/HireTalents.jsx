import styles from "../Styles/HireTalents.module.css";
import { FaArrowDown } from "react-icons/fa6";
import AboutImg from "../assets/aboutimg.jpg";
import { useEffect } from "react";
import useSubmitRequirements from "../Hooks/useSubmitRequirements";
import BtnLoader from "../Components/BtnLoader";
import { ToastContainer } from "react-toastify";


export default function HireTalents (){
    useEffect( () => {
    window.scrollTo(0,0);
[]})

    const {submitRequirements, loading, error} = useSubmitRequirements();

    const handleSubmitRequirements = async (e) => {
        e.preventDefault();

        const fullName = e.target.elements.fullName.value;
        const email = e.target.elements.email.value;
        const companyName = e.target.elements.companyName.value;
        const jobTitle = e.target.elements.jobTitle.value;
        const phoneNumber = e.target.elements.phoneNumber.value;
        const specialty = e.target.elements.specialty.value;
        const service = e.target.elements.service.value;
        const details = e.target.elements.detail.value;
        const description = e.target.elements.detail.value;

        await submitRequirements(fullName, email, companyName, jobTitle, phoneNumber, specialty, service, details, description);
        e.target.reset();


    }


    return <>
    <div className={styles.hireBox}>

            <div className={styles.processStep}>
                <h1>Our Hiring Process</h1>
                <FaArrowDown fontSize={40} />
            </div>
        
            <div className={styles.hireStep} data-aos="fade-up">

                <div className={styles.hireMain} >
                    
                <div className={styles.numBox}>
                    <span>Step 1</span>
                </div>

                <div className={styles.step}>
                    <h3>Discovery Call</h3>
                    <p>We understand your business and workforce needs.</p>
                </div>
            </div>


            <div className={styles.hireMain}>
                
                <div className={styles.numBox}>
                    <span>Step 2</span>
                </div>

                <div className={styles.step}>
                    <h3>Candidate Sourcing</h3>
                    <p>We recruit, screen, and interview.</p>
                </div>
            </div>

             <div className={styles.hireMain} data-aos="fade-up">
                
                <div className={styles.numBox}>
                    <span>Step 3</span>
                </div>

                <div className={styles.step}>
                    <h3>Client Submission</h3>
                    <p>We present top candidates tailored to your goals.</p>
                </div>
            </div>

             <div className={styles.hireMain}>
                
                <div className={styles.numBox}>
                    <span>Step 4</span>
                </div>

                <div className={styles.step}>
                    <h3>Placement & Onboarding</h3>
                    <p>We handle the paperwork and onboarding process.</p>
                </div>
            </div>

             <div className={styles.hireMain}>
                
                <div className={styles.numBox}>
                    <span>Step 5</span>
                </div>

                <div className={styles.step}>
                    <h3>Ongoing Support</h3>
                    <p>We manage payroll, compliance, and performance reviews.</p>
                </div>
            </div>
        </div>
    </div>

     <form className={styles.formBox} data-aos="fade-up" onSubmit={handleSubmitRequirements}>

            <div className={styles.headBox}>
                <h2>Tell Us Your Staffing Need?</h2>
                <p>Let's know your required staffing need</p>
            </div>


            <div className={styles.partForm}>
                
            <div className={styles.imgBox}>
                <img src={AboutImg} alt="img" />
            </div>
            

            <div>
                <div className={styles.inputForm2}>
                    <label>Full name</label>
                    <input type="text" name="fullName" required/>
                </div>
               
            <div className={styles.InpFormBox}>
                <div className={styles.inputForm}>
                    <label>Business email </label>
                    <input type="email" name="email" required />
                </div>

                  <div className={styles.inputForm}>
                    <label>Company name</label>
                    <input type="text" name="companyName" required />
                </div>
            </div>

            <div className={styles.InpFormBox}>
                <div className={styles.inputForm}>
                    <label>Job title</label>
                    <input type="text" name="jobTitle" required />
                </div>

                  <div className={styles.inputForm}>
                    <label>Phone number </label>
                    <input type="text" name="phoneNumber" required />
                </div>
            </div>

        
              <div className={styles.InpFormBox}>
                    <div className={styles.inputForm}>
                        <label>Specialty needed</label>
                        <select name="specialty" required>
                            <option value="">Please Select</option>
                            <option value="Health Care">Health Care</option>
                            <option value="Information Technology">Information Technology</option>
                            <option value="Finance & Accounting">Finance & Accounting</option>
                            <option value="Administrative & Clerical">Administrative & Clerical</option>
                            <option value="Customer Service & Call Centers">Customer Service & Call Centers</option>
                        </select>
                    </div>

                      <div className={styles.inputForm}>
                        <label>Service required</label>
                        <select name="service" required>
                            <option value="">Please Select</option>
                            <option value="Staff Augmentation (Temporary/Contract/Contract-to-Hire)">Staff Augmentation (Temporary/Contract/Contract-to-Hire)</option>
                            <option value="Direct Hire or Executive Search">Direct Hire or Executive Search</option>
                            <option value="Professional Services & Consulting">Professional Services & Consulting</option>
                            <option value="Other (please specify)">Other (please specify)</option>
                          
                        </select>
                    </div>
            </div>

            <div className={styles.textInp}>
                <label htmlFor="">Requirements Description</label>
                <textarea name="detail"></textarea>
            </div>


              <div className={styles.partnerBtn}>
                <button> {loading ? <BtnLoader loaderText="submitting..." /> : "Partner With Us"}</button>
            </div>
            </div>
           

              

            </div>
          

        </form>

        <ToastContainer />
    </>
}