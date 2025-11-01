import Header from "../Components/Header";
import About from "../Components/About";
import Footer from "../Components/Footer";
import Services from "../Components/Services";
import SectionDivider from "../Components/SectionDivider";
import Whykaystaff from "../Components/Whykaystaff"
import TitleUpdater from "../utilities/TitleUpdater";

export default function AboutUs(){
    TitleUpdater("About Kaystaff | Kaystaff LLC");
    return <>
        <Header />
        <SectionDivider value1="About Us" />
        <About />
        <Whykaystaff />
        <Services />
        <Footer />
    </>
    
}