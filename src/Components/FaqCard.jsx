import styles from "../Styles/Faq.module.css";
import { IoAddCircleOutline } from "react-icons/io5";
import { IoIosRemoveCircleOutline } from "react-icons/io";
import { useState } from "react";

export default function FaqCard({question, answer}){

  const [show, setShow] = useState(false);


  function showAnswerhandler (){
      if(show){
          setShow(false);
      }
      else {
        setShow(true);
      }
  }

    return <div className={styles.faqMainCard} data-aos="fade-up">
         <div className={styles.faqCardBox}>
            <h3>{question}</h3>

            {show ? <IoIosRemoveCircleOutline fontSize={25} onClick={showAnswerhandler} /> : <IoAddCircleOutline fontSize={25} onClick={showAnswerhandler}/>}
          
        </div>

      {show ? <p>{answer}</p> : null}
    </div>

}