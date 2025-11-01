import Header from "../Components/Header"
import ServicesBox from "../Components/ServicesBox";
import Footer from "../Components/Footer"
import Experise from "../Components/Expertise";
import Steps2 from "../Components/Steps2";
import TitleUpdater from "../utilities/TitleUpdater";

export default function ServicesPage(){
    TitleUpdater("Our Services | Kaystaff LLC");

    return <>
        <Header />
        <ServicesBox />
        <Steps2 />
        <Experise />
        <Footer />
    </>
}