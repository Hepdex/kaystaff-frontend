import styles from "../Styles/Faq.module.css";
import FaqCard from "./FaqCard";
import { useEffect } from "react";

export default function FAQ({top}){

    useEffect( () => {
        window.scrollTo(0,0);
    []});


    const style1 = {
      padding: 80,
      paddingTop: top,
      background: "#f0f8ff",
      paddingBottom: 100,
    }


    return   <div style={style1} className={styles.faqBox}>
        
            <h1 className={styles.headFaq}>Frequently Asked Questions</h1>
            <p className={styles.headFaqp}>Most Popular questions asked about our services</p>


            <div className={styles.faqContentBox}>
              <FaqCard 
              question="How do I apply for a job through your agency?" 
              answer="You can apply online through our job portal, submit your resume directly, you can us contact us to speak with a recruiter." />

              <FaqCard 
              question="Do I have to pay to use your services?" 
              answer="No. Our services are completely free for job seekers. Employers cover the cost of staffing services." />

              <FaqCard 
              question="What types of jobs do you offer?" 
              answer="We place candidates in temporary, temp-to-hire, and direct-hire positions across industries such as administrative & Clerical, healthcare, IT, Finance & Accounting, Customer Service & Call Centers and more." />

              <FaqCard 
              question="How long does it take to get a job?" 
              answer="It depends on your skills, experience, and availability. Some placements happen within days, while others may take longer depending on client needs." />

              <FaqCard 
              question="Can I work flexible hours or part-time?" 
              answer="Yes. We offer opportunities ranging from part-time and seasonal roles to full-time permanent positions." />

              <FaqCard 
              question="What staffing solutions do you provide?" 
              answer="We offer temporary staffing, temp-to-hire, and direct-hire solutions to meet your short-term and long-term workforce needs." />

              <FaqCard 
              question="How quickly can you fill a position?" 
              answer="Depending on the role, we can provide qualified candidates within 24–48 hours for many positions." />

              <FaqCard 
              question="How do you screen candidates?" 
              answer="Our process includes application review, skills testing, background checks, reference verification, and in-depth interviews." />
            </div>
    </div>
}
