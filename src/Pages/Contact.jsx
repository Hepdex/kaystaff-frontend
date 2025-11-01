import Header from "../Components/Header";
import Contact from "../Components/Contact";
import Footer from "../Components/Footer";
import FAQ from "../Components/FAQ";
import TitleUpdater from "../utilities/TitleUpdater";

export default function ContactPage(){
    TitleUpdater("Contact Us | Kaystaff LLC");

    return <>
        <Header />
        <Contact /> 
        <FAQ top={"350px"}/>
        <Footer />
    </>
}