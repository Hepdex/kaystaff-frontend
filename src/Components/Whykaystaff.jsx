import styles from "../Styles/Whykaystaff.module.css";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { FaRegHandshake } from "react-icons/fa6";
import { BsAward } from "react-icons/bs";
import { HiOutlineLightBulb } from "react-icons/hi";
import { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';


export default function Whykaystaff(){

      useEffect(() => {
            AOS.init();
            window.scrollTo(0,0);
          }, [])


    return <div className={styles.whyBox}>

           <div className={styles.whyMain}>
             <h1>Why Kaystaff?</h1>
            <p>We take the stress out of hiring and job searching by connecting qualified professionals with
            the businesses that  <br /> need  them most. With Kaystaff, you can trust that we’re working on your
            behalf to deliver the right fit, every time.
            </p>
           </div>


            <div className={styles.whyMainBox} data-aos="fade-up">
                <div className={styles.whyContent}>
                    <VscWorkspaceTrusted />
                    <h3>Reliability</h3>
                    <p>We provide dependable staffing solutions that ensure businesses can run smoothly and
                    professionals can grow in their careers.</p>
                </div>


                <div className={styles.whyContent}>
                    <FaRegHandshake />
                    <h3>Partnership</h3>
                    <p>Our team listens closely, collaborates with you, and tailors our services to meet your unique
                    needs.</p>
                </div>


                 <div  className={styles.whyContent}>
                    <BsAward/>
                    <h3>Integrity</h3>
                    <p>We believe in transparency and honesty, keeping communication clear and expectations
                    aligned.
                    </p>
                </div>


                 <div  className={styles.whyContent}>
                    <HiOutlineLightBulb />
                    <h3>Expertise</h3>
                    <p>From short-term projects to long-term placements, our industry knowledge allows us to
match talent and employers with precision.
                    </p>
                </div>
            </div>

    </div>
}
