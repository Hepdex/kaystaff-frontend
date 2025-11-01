import styles from "../Styles/Carreer.module.css";
import storyImg from "../assets/sev1.jpg";
import Button from "../Components/Button";
import { IoCheckmarkDoneOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { BiError } from "react-icons/bi";
import { useEffect } from "react";

export default function Career(){

    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0,0);
    }, [])


    return <div className={styles.careerBox}>
        <div className={styles.careerHeader}>
            <h2>Join our global team <br /> of amazing talents.</h2>
            <a href="#jobs">Find Job Roles</a>
        </div>

        <div className={styles.ourStoryBox}>
           <div className={styles.headStoryBox}>
             <h2>Our Story</h2>
            <p>Who we are and why we stand out</p>

           </div>

            <div className={styles.mainStoryBox}>
                <div className={styles.mainStoryImg}>
                    <img src={storyImg} alt="story" />
                </div>


                <div className={styles.mainStoryInfo}>
                        <h3>Who we are?</h3>
                        <p className={styles.checkText}>With over 15 years of experience in the employment industry, Kaystaff has built a reputation for excellence in recruitment. Our team of recruiters has a deep understanding of the job market and can help candidates navigate the hiring process with confidence. At Kaystaff, we are committed to providing exceptional service to both job seekers and employers. We take the stress out of hiring and job searching by connecting qualified professionals with the businesses that
                    need them most. With Kaystaff, you can trust that we’re working on your behalf to deliver the right fit, every time.</p>

                    <div className={styles.checkBox}>
                        <IoCheckmarkDoneOutline fontSize={25} />
                        <p> We provide dependable staffing solutions that ensure businesses can run smoothly and professionals can grow in their careers.</p>
                    </div>

                     <div className={styles.checkBox}>
                        <IoCheckmarkDoneOutline fontSize={25} />
                        <p>Our team listens closely, collaborates with clients, and tailors our services to meet their unique needs.</p>
                    </div>

                     <div className={styles.checkBox}>
                        <IoCheckmarkDoneOutline fontSize={25} />
                        <p>We believe in transparency and honesty, keeping communication clear and expectations aligned.</p>
                    </div>

                     <div className={styles.checkBox} id="jobs">
                        <IoCheckmarkDoneOutline fontSize={25} />
                        <p>From short-term projects to long-term placements, our industry knowledge allows us to match talent and employers with precision.</p>
                    </div>
                </div>
            </div>
        </div>


        <div className={styles.jobPositions}>
                <h2>Job Openings Available</h2>

                <div className={styles.jobOpenError}>
                    <BiError fontSize={30} fill="#ccc8c8ff" />
                    <p>We are currently not hiring</p>

                     <Button value="Find Jobs" action={() => navigate("/find-jobs")} />
                </div>
        </div>
    </div>
}