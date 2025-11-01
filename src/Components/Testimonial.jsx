import styles from "../Styles/Testimonials.module.css";
import headshot from "../assets/h1.png";
import headshot2 from "../assets/h2.png";
import 'aos/dist/aos.css';
import { useEffect } from "react";

export default function Testimonials(){
       useEffect( () => {
            window.scrollTo(0,0);
        []})
    
    return <div className={styles.testimonialsBox}>
          <div className={styles.expertiseHead}>
                    <h2>Testimonials & Case Studies</h2>
                     <p>What Our Clients & Contractors Say</p>
                </div>

        <div className={styles.testimonialsMain} data-aos="fade-up">
                 <div className={styles.boxTest}>
                    <div className={styles.imgBox}>
                        <img src={headshot} alt="testimonial" />
                    </div>

                    <div>
                        <p><span>“</span>Kaystaff helped us scale fast while staying compliant. <span>”</span></p>
                        <p className={styles.clientName}>~ Sarah Martins</p>
                    </div>
                </div>

                <div  className={styles.boxTest}>
                       <div className={styles.imgBox}>
                        <img src={headshot2} alt="testimonial" />
                    </div>

                    
                    <div>
                        <p><span>“</span>I landed a job in two weeks thanks to their team. <span>”</span></p>
                        <p className={styles.clientName}>~ James Mark</p>
                    </div>
                </div>
        </div>
    </div>
}